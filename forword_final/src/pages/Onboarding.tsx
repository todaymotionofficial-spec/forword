import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2 } from "lucide-react";

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // TODO: Save user preferences to Lovable Cloud
      navigate("/");
    }
  };

  const handleSkip = () => {
    navigate("/");
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--gradient-subtle)" }}>
      <div className="w-full max-w-2xl">
        {/* Brand Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-foreground">FOR:</span>
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              WORD
            </span>
          </h1>
          <p className="text-muted-foreground">시작하기 전에 몇 가지 설정을 해볼까요?</p>
        </div>

        <Card className="shadow-lg" style={{ boxShadow: "var(--shadow-medium)" }}>
          <CardHeader>
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>단계 {step} / {totalSteps}</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <CardTitle>팀 정보</CardTitle>
                  <CardDescription>당신의 팀에 대해 알려주세요</CardDescription>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="team-name">팀 이름</Label>
                    <Input
                      id="team-name"
                      placeholder="예: 마케팅팀, 개발팀"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team-size">팀 규모</Label>
                    <Input
                      id="team-size"
                      type="number"
                      placeholder="팀 구성원 수"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <CardTitle>프로젝트 목표</CardTitle>
                  <CardDescription>주요 목표를 설정하세요</CardDescription>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-goal">주요 목표</Label>
                    <Textarea
                      id="project-goal"
                      placeholder="이번 분기에 달성하고 싶은 목표를 적어주세요"
                      rows={4}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeline">목표 기간</Label>
                    <Input
                      id="timeline"
                      type="date"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <CardTitle>알림 설정</CardTitle>
                  <CardDescription>프로젝트 알림을 어떻게 받으시겠어요?</CardDescription>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent/50 cursor-pointer transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">이메일 알림</p>
                      <p className="text-sm text-muted-foreground">중요한 업데이트를 이메일로 받습니다</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent/50 cursor-pointer transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">데일리 리포트</p>
                      <p className="text-sm text-muted-foreground">매일 프로젝트 진행 상황을 요약합니다</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent/50 cursor-pointer transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">마일스톤 알림</p>
                      <p className="text-sm text-muted-foreground">중요한 마일스톤 달성 시 알림을 받습니다</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handleSkip}
              >
                건너뛰기
              </Button>
              <div className="flex gap-2">
                {step > 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                  >
                    이전
                  </Button>
                )}
                <Button onClick={handleNext}>
                  {step === totalSteps ? "시작하기" : "다음"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
