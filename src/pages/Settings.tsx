import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { locations, experienceLevels, modes } from "@/data/jobs";
import { usePreferences, Preferences } from "@/hooks/usePreferences";
import { toast } from "sonner";
import { X } from "lucide-react";

const Settings = () => {
  const { preferences, save } = usePreferences();
  const [form, setForm] = useState<Preferences>(preferences);

  const set = <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleMode = (mode: string) => {
    set(
      "preferredModes",
      form.preferredModes.includes(mode)
        ? form.preferredModes.filter((m) => m !== mode)
        : [...form.preferredModes, mode]
    );
  };

  const addLocation = (loc: string) => {
    if (!form.preferredLocations.includes(loc)) {
      set("preferredLocations", [...form.preferredLocations, loc]);
    }
  };

  const removeLocation = (loc: string) => {
    set("preferredLocations", form.preferredLocations.filter((l) => l !== loc));
  };

  const handleSave = () => {
    save(form);
    toast.success("Preferences saved successfully.");
  };

  return (
    <section className="px-s4 pt-s5 pb-s4 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Settings</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        Configure your job matching preferences.
      </p>

      <Card className="mt-s4">
        <CardHeader>
          <CardTitle className="font-serif text-xl">Job Preferences</CardTitle>
          <CardDescription>These settings power your match scores and daily digest.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-s3">
          <div className="space-y-s1">
            <Label htmlFor="roleKeywords">Role Keywords (comma-separated)</Label>
            <Input
              id="roleKeywords"
              placeholder="e.g. frontend, react, intern"
              value={form.roleKeywords}
              onChange={(e) => set("roleKeywords", e.target.value)}
            />
          </div>

          <div className="space-y-s1">
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Input
              id="skills"
              placeholder="e.g. react, typescript, python"
              value={form.skills}
              onChange={(e) => set("skills", e.target.value)}
            />
          </div>

          <div className="space-y-s1">
            <Label>Experience Level</Label>
            <Select value={form.experienceLevel} onValueChange={(v) => set("experienceLevel", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                {experienceLevels.map((level) => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-s1">
            <Label>Preferred Locations</Label>
            <Select onValueChange={addLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Add a location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.preferredLocations.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-s1">
                {form.preferredLocations.map((loc) => (
                  <Badge key={loc} variant="secondary" className="flex items-center gap-1">
                    {loc}
                    <button onClick={() => removeLocation(loc)}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-s1">
            <Label>Work Mode</Label>
            <div className="flex gap-s2">
              {modes.map((mode) => (
                <label key={mode} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={form.preferredModes.includes(mode)}
                    onCheckedChange={() => toggleMode(mode)}
                  />
                  <span className="text-sm">{mode}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-s1">
            <Label>Minimum Match Score: {form.minMatchScore}%</Label>
            <Slider
              value={[form.minMatchScore]}
              onValueChange={([v]) => set("minMatchScore", v)}
              max={100}
              min={0}
              step={5}
            />
          </div>

          <Button onClick={handleSave} className="w-full">
            Save Preferences
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};

export default Settings;
