import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Clock, Phone, RotateCcw, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BotConfiguration() {
  const { toast } = useToast();
  const [config, setConfig] = useState({
    callStartTime: "09:00",
    callEndTime: "17:00",
    timezone: "America/New_York",
    maxAttempts: 3,
    redialInterval: 60,
    enableRedial: true,
    skipWeekends: true,
    maxCallsPerDay: 100,
  });

  const handleSave = () => {
    console.log("Saving configuration:", config);
    toast({
      title: "Configuration Saved",
      description: "Your AI voice bot settings have been updated successfully.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Call Timing Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <CardTitle>Call Timing Settings</CardTitle>
          </div>
          <CardDescription>
            Configure when your AI voice bot should make calls
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="start-time">Call Start Time</Label>
              <Input
                id="start-time"
                type="time"
                value={config.callStartTime}
                onChange={(e) => setConfig({ ...config, callStartTime: e.target.value })}
                data-testid="input-start-time"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-time">Call End Time</Label>
              <Input
                id="end-time"
                type="time"
                value={config.callEndTime}
                onChange={(e) => setConfig({ ...config, callEndTime: e.target.value })}
                data-testid="input-end-time"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Select value={config.timezone} onValueChange={(value) => setConfig({ ...config, timezone: value })}>
              <SelectTrigger id="timezone" data-testid="select-timezone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                <SelectItem value="Europe/London">London (GMT)</SelectItem>
                <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                <SelectItem value="Asia/Dubai">Dubai (GST)</SelectItem>
                <SelectItem value="Asia/Singapore">Singapore (SGT)</SelectItem>
                <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="skip-weekends">Skip Weekends</Label>
              <p className="text-sm text-muted-foreground">
                Don't make calls on Saturdays and Sundays
              </p>
            </div>
            <Switch
              id="skip-weekends"
              checked={config.skipWeekends}
              onCheckedChange={(checked) => setConfig({ ...config, skipWeekends: checked })}
              data-testid="switch-skip-weekends"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="max-calls">Maximum Calls Per Day</Label>
              <span className="text-sm font-medium text-foreground">{config.maxCallsPerDay}</span>
            </div>
            <Slider
              id="max-calls"
              min={10}
              max={500}
              step={10}
              value={[config.maxCallsPerDay]}
              onValueChange={([value]) => setConfig({ ...config, maxCallsPerDay: value })}
              data-testid="slider-max-calls"
            />
          </div>
        </CardContent>
      </Card>

      {/* Redial Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-primary" />
            <CardTitle>Redial Settings</CardTitle>
          </div>
          <CardDescription>
            Configure automatic redial attempts for unanswered calls
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="enable-redial">Enable Automatic Redial</Label>
              <p className="text-sm text-muted-foreground">
                Automatically retry calling contacts who don't answer
              </p>
            </div>
            <Switch
              id="enable-redial"
              checked={config.enableRedial}
              onCheckedChange={(checked) => setConfig({ ...config, enableRedial: checked })}
              data-testid="switch-enable-redial"
            />
          </div>

          {config.enableRedial && (
            <>
              <Separator />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="max-attempts">Maximum Redial Attempts</Label>
                  <span className="text-sm font-medium text-foreground">{config.maxAttempts}</span>
                </div>
                <Slider
                  id="max-attempts"
                  min={1}
                  max={10}
                  step={1}
                  value={[config.maxAttempts]}
                  onValueChange={([value]) => setConfig({ ...config, maxAttempts: value })}
                  data-testid="slider-max-attempts"
                />
                <p className="text-xs text-muted-foreground">
                  Total number of call attempts including the initial call
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="redial-interval">Redial Interval (minutes)</Label>
                  <span className="text-sm font-medium text-foreground">{config.redialInterval}</span>
                </div>
                <Slider
                  id="redial-interval"
                  min={5}
                  max={240}
                  step={5}
                  value={[config.redialInterval]}
                  onValueChange={([value]) => setConfig({ ...config, redialInterval: value })}
                  data-testid="slider-redial-interval"
                />
                <p className="text-xs text-muted-foreground">
                  Time to wait between redial attempts
                </p>
              </div>

              <div className="p-4 bg-muted rounded-md">
                <h4 className="text-sm font-medium text-foreground mb-2">Redial Summary</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Initial call attempt + {config.maxAttempts - 1} redial{config.maxAttempts > 2 ? 's' : ''}</li>
                  <li>• {config.redialInterval} minute interval between attempts</li>
                  <li>• Total time span: {((config.maxAttempts - 1) * config.redialInterval / 60).toFixed(1)} hours</li>
                </ul>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Call Volume Control */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            <CardTitle>Call Volume Control</CardTitle>
          </div>
          <CardDescription>
            Manage call pacing and volume to optimize performance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="concurrent-calls">Concurrent Calls</Label>
              <Select defaultValue="1">
                <SelectTrigger id="concurrent-calls" data-testid="select-concurrent-calls">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 call at a time</SelectItem>
                  <SelectItem value="2">2 calls at a time</SelectItem>
                  <SelectItem value="3">3 calls at a time</SelectItem>
                  <SelectItem value="5">5 calls at a time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="call-pace">Call Pacing</Label>
              <Select defaultValue="normal">
                <SelectTrigger id="call-pace" data-testid="select-call-pace">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slow">Slow (1 call every 5 min)</SelectItem>
                  <SelectItem value="normal">Normal (1 call every 2 min)</SelectItem>
                  <SelectItem value="fast">Fast (1 call every minute)</SelectItem>
                  <SelectItem value="aggressive">Aggressive (continuous)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button size="lg" onClick={handleSave} data-testid="button-save-config">
          <Save className="mr-2 h-4 w-4" />
          Save Configuration
        </Button>
      </div>
    </div>
  );
}
