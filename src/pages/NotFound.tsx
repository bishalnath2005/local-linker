import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-background p-6">
      <div className="text-center">
        <div className="font-display text-7xl font-bold text-gradient">404</div>
        <p className="mt-2 text-muted-foreground">This route is off the grid.</p>
        <Link to="/"><Button className="mt-6 bg-gradient-electric text-white">Back to dashboard</Button></Link>
      </div>
    </div>
  );
}
