import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");

  return (
    <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:shadow-lg transition-all">
      <CardContent className="p-6">
        <div className="text-center">
          <p className="text-sm font-medium opacity-90 mb-2">NOW</p>
          <div className="font-mono text-5xl font-bold tracking-wider" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {hours}:{minutes}
          </div>
          <p className="text-xs opacity-75 mt-3">당신이 쓰고 있는 시간</p>
        </div>
      </CardContent>
    </Card>
  );
};
