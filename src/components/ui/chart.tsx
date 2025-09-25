import * as React from 'react';
import * as Recharts from 'recharts';

import { cn } from '@/lib/utils';

// Define temas para cores dinâmicas
const THEMES = { light: '', dark: '.dark' } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  );
};

type ChartContextProps = { config: ChartConfig };
const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error('useChart must be used within a <ChartContainer />');
  return context;
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    config: ChartConfig;
    children: React.ReactNode;
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = 'ChartContainer';

// Estilos dinâmicos para cores
const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(([_, cfg]) => cfg.theme || cfg.color);
  if (!colorConfig.length) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, cfg]) => {
    const color = cfg.theme?.[theme as keyof typeof cfg.theme] || cfg.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .filter(Boolean)
  .join('\n')}
}`
          )
          .join('\n'),
      }}
    />
  );
};

// Tooltip seguro
const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  Recharts.TooltipProps & { hideLabel?: boolean; hideIndicator?: boolean; indicator?: 'line' | 'dot' | 'dashed'; nameKey?: string; labelKey?: string }
>((props, ref) => {
  const { config } = useChart();
  const {
    active,
    payload = [],
    hideLabel = false,
    hideIndicator = false,
    indicator = 'dot',
    label,
    labelKey,
    nameKey,
    formatter,
    className,
    labelClassName,
    labelFormatter,
  } = props;

  const chartPayload = payload as Recharts.TooltipPayload[];

  if (!active || !chartPayload.length) return null;

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel) return null;
    const [item] = chartPayload;
    if (!item) return null;

    const key = `${labelKey || item.dataKey || item.name || 'value'}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value = !labelKey && typeof label === 'string' ? config[label as keyof typeof config]?.label || label : itemConfig?.label;

    if (!value) return null;
    return <div className={cn('font-medium', labelClassName)}>{labelFormatter ? labelFormatter(value, chartPayload) : value}</div>;
  }, [chartPayload, hideLabel, label, labelFormatter, labelClassName, config, labelKey]);

  return (
    <div
      ref={ref}
      className={cn(
        'grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl',
        className
      )}
    >
      {tooltipLabel}
      <div className="grid gap-1.5">
        {chartPayload.map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || 'value'}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);
          const indicatorColor = item.payload?.fill ?? item.color;

          return (
            <div key={key} className={cn('flex w-full flex-wrap items-stretch gap-2', indicator === 'dot' && 'items-center')}>
              {!hideIndicator && (
                <div
                  className={cn('shrink-0 rounded-[2px]', {
                    'h-2.5 w-2.5': indicator === 'dot',
                    'w-1': indicator === 'line',
                    'w-0 border-[1.5px] border-dashed bg-transparent': indicator === 'dashed',
                  })}
                  style={{ '--color-bg': indicatorColor, '--color-border': indicatorColor } as React.CSSProperties}
                />
              )}
              <div className="flex flex-1 justify-between leading-none items-center">
                <span className="text-muted-foreground">{itemConfig?.label || item.name}</span>
                {item.value !== undefined && <span className="font-mono font-medium tabular-nums text-foreground">{item.value.toLocaleString()}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
ChartTooltipContent.displayName = 'ChartTooltipContent';

// Legend seguro
const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & Pick<Recharts.LegendProps, 'payload' | 'verticalAlign'> & { hideIcon?: boolean; nameKey?: string }
>((props, ref) => {
  const { config } = useChart();
  const { className, hideIcon = false, payload = [], verticalAlign = 'bottom', nameKey } = props;
  const legendPayload = payload as Recharts.LegendPayload[];

  if (!legendPayload.length) return null;

  return (
    <div ref={ref} className={cn('flex items-center justify-center gap-4', verticalAlign === 'top' ? 'pb-3' : 'pt-3', className)}>
      {legendPayload.map((item) => {
        const key = `${nameKey || item.dataKey || item.name || 'value'}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        return (
          <div key={key} className="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground">
            {itemConfig?.icon && !hideIcon ? <itemConfig.icon /> : <div className="h-2 w-2 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color ?? 'transparent' }} />}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = 'ChartLegendContent';

// Helper para extrair configuração de payload
function getPayloadConfigFromPayload(config: ChartConfig, payload: Recharts.TooltipPayload | Recharts.LegendPayload, key: string) {
  if (typeof payload !== 'object' || !payload) return undefined;

  const payloadObj = 'payload' in payload && typeof payload.payload === 'object' ? payload.payload : payload;
  return config[key as keyof typeof config] ?? config[payloadObj[key] as keyof typeof config];
}

// Export
export { ChartContainer, ChartTooltipContent, ChartLegendContent, ChartStyle };
export const ChartTooltip = Recharts.Tooltip;
export const ChartLegend = Recharts.Legend;
