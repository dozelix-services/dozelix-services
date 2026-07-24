declare module '@calcom/embed-react' {
  export function getCalApi(opts?: { namespace?: string }): Promise<any>;
  export default function Cal(props: any): JSX.Element;
}
