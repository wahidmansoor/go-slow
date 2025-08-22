import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type StatTileProps = {
  label: string;
  value: string | number;
  hint?: string;
};

export default function StatTile({ label, value, hint }: StatTileProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {hint ? <div className="text-xs text-gray-500 mt-1">{hint}</div> : null}
      </CardContent>
    </Card>
  );
}
