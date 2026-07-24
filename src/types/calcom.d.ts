declare module '@calcom/embed-react' {
  export function getCalApi(opts?: { namespace?: string }): Promise<(...args: unknown[]) => void>;
  export default function Cal(props: Record<string, unknown>): JSX.Element;
}
