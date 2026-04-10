import { Layout } from "@/components/Layout";
import { MemoCard } from "@/components/dashboard/MemoCard";
import { ProjectsCard } from "@/components/dashboard/ProjectsCard";
import { FlowCard } from "@/components/dashboard/FlowCard";
import { DigitalClock } from "@/components/dashboard/DigitalClock";
import { Calendar } from "@/components/dashboard/Calendar";
import { InsightCard } from "@/components/dashboard/InsightCard";
import { OutputsCard } from "@/components/dashboard/OutputsCard";

const Index = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Memos & Projects (Larger - 50%) */}
          <div className="lg:col-span-6 space-y-6">
            <MemoCard />
            <ProjectsCard />
          </div>

          {/* Middle Column - Graph Insights (25%) */}
          <div className="lg:col-span-3 space-y-6">
            <FlowCard />
          </div>

          {/* Right Column - Calendar & Widgets (25%) */}
          <div className="lg:col-span-3 space-y-6">
            <DigitalClock />
            <Calendar />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
