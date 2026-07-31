import React, { useState } from 'react';
import { Settings, Save, ToggleLeft, ToggleRight } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const SettingsPage: React.FC = () => {
  const [refreshRate, setRefreshRate] = useState('3000');
  const [backendUrl, setBackendUrl] = useState('/api');
  const [demoFluctuations, setDemoFluctuations] = useState(true);
  const [fakeMqtt, setFakeMqtt] = useState(true);
  const [verboseLogger, setVerboseLogger] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');

    // Simulate saving settings payload
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2 font-display">
          <Settings className="h-6 w-6 text-indigo-500 animate-float" />
          Dashboard Settings
        </h1>
        <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-1">
          Configure telemetry request frequencies, API connection endpoints, and development
          simulation flags.
        </p>
      </div>

      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        {/* Core preferences */}
        <Card className="border border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-bold font-display text-foreground">
              Telemetry Frequencies
            </CardTitle>
            <CardDescription className="text-xs text-zinc-500 font-sans mt-0.5">
              Determine how frequently the client asks for server metrics.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] text-zinc-450 dark:text-zinc-500 font-bold uppercase tracking-wider font-mono">
                Metrics Refresh Rate
              </label>
              <select
                value={refreshRate}
                onChange={(e) => setRefreshRate(e.target.value)}
                className="bg-card border border-border text-foreground text-xs rounded-lg px-3.5 py-2.5 max-w-xs focus:outline-none focus:border-indigo-500 dark:focus:border-zinc-700 transition-colors cursor-pointer font-sans"
              >
                <option value="1000">High Speed (1s)</option>
                <option value="3000">Balanced (3s)</option>
                <option value="5000">Standard (5s)</option>
                <option value="10000">Power Save (10s)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Backend config */}
        <Card className="border border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-bold font-display text-foreground">
              Backend Endpoint Destination
            </CardTitle>
            <CardDescription className="text-xs text-zinc-500 font-sans mt-0.5">
              Redirect telemetry queries to a custom Node.js endpoint.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] text-zinc-450 dark:text-zinc-500 font-bold uppercase tracking-wider font-mono">
                Express Server Base URL
              </label>
              <input
                type="text"
                value={backendUrl}
                onChange={(e) => setBackendUrl(e.target.value)}
                placeholder="/api"
                className="bg-card border border-border text-foreground text-xs rounded-lg px-3.5 py-2.5 max-w-md focus:outline-none focus:border-indigo-500 dark:focus:border-zinc-700 transition-all font-mono"
              />
            </div>
          </CardContent>
        </Card>

        {/* Simulated Telemetry Controls */}
        <Card className="border border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-bold font-display text-foreground">
              Development & Simulation Toggles
            </CardTitle>
            <CardDescription className="text-xs text-zinc-500 font-sans mt-0.5">
              Toggle virtual server responses to simplify local debugging.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 divide-y divide-border">
            {/* Toggle Fluctuations */}
            <div className="flex items-center justify-between pt-0 pb-3.5">
              <div className="space-y-1 pr-4">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-display">
                  Telemetry Wave Fluctuation
                </span>
                <span className="text-[10px] text-zinc-500 block leading-normal">
                  Introduce sine wave fluctuations to simulated CPU loads.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDemoFluctuations(!demoFluctuations)}
                className="text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
              >
                {demoFluctuations ? (
                  <ToggleRight className="h-8.5 w-8.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <ToggleLeft className="h-8.5 w-8.5 text-zinc-300 dark:text-zinc-700" />
                )}
              </button>
            </div>

            {/* Fake MQTT Streams */}
            <div className="flex items-center justify-between pt-3.5 pb-3.5">
              <div className="space-y-1 pr-4">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-display">
                  MQTT Events Simulation
                </span>
                <span className="text-[10px] text-zinc-500 block leading-normal">
                  Generate random ESP32 and zigbee log lines in aggregated logs.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFakeMqtt(!fakeMqtt)}
                className="text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
              >
                {fakeMqtt ? (
                  <ToggleRight className="h-8.5 w-8.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <ToggleLeft className="h-8.5 w-8.5 text-zinc-300 dark:text-zinc-700" />
                )}
              </button>
            </div>

            {/* Verbose Logger */}
            <div className="flex items-center justify-between pt-3.5">
              <div className="space-y-1 pr-4">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-display">
                  Verbose Console Logger
                </span>
                <span className="text-[10px] text-zinc-500 block leading-normal">
                  Print API queries lifecycle metrics directly inside the browser inspect console.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVerboseLogger(!verboseLogger)}
                className="text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
              >
                {verboseLogger ? (
                  <ToggleRight className="h-8.5 w-8.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <ToggleLeft className="h-8.5 w-8.5 text-zinc-300 dark:text-zinc-700" />
                )}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Action button */}
        <div className="flex items-center space-x-4">
          <Button
            type="submit"
            disabled={saveStatus === 'saving'}
            className="flex items-center gap-1.5 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 font-semibold text-xs h-9.5 px-4.5 rounded-lg transition-colors"
          >
            <Save className="h-4 w-4" />
            <span>{saveStatus === 'saving' ? 'Saving Settings...' : 'Save Settings'}</span>
          </Button>

          {saveStatus === 'success' && (
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl">
              CONFIGURATION PREFERENCES SAVED SUCCESSFULLY
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
