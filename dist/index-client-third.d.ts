import { PropsWithChildren } from "react";
interface Properties extends PropsWithChildren {
  gaId?: string;
}
export declare function AnalyticsProvider({ gaId, children }: Properties): import("react").JSX.Element;
export declare function useAnalytics(): {
  sendEvent: ((this: void, name: string, parameters?: Record<string, unknown>) => void) | undefined;
};
export {};