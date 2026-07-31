import React, { useState, useRef, useEffect } from 'react';
import { Terminal, ShieldAlert, Cpu } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export const SshPage: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<LogLine[]>([
    { text: 'Ubuntu 22.04.4 LTS (GNU/Linux 5.15.0-101-generic x86_64)', type: 'output' },
    { text: 'Welcome to the Apex Server browser terminal portal.', type: 'output' },
    { text: 'Type "help" for a list of available emulator commands.', type: 'output' },
    { text: '------------------------------------------------------------', type: 'output' },
    { text: 'WARNING: Native browser SSH terminal is scheduled for v0.5.', type: 'error' },
    { text: 'This console operates in sandbox emulation mode.', type: 'error' },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll terminal bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const newHistory = [
      ...terminalHistory,
      { text: `admin@apex-server:~$ ${cmd}`, type: 'input' as const },
    ];
    const lowerCmd = cmd.toLowerCase();

    if (lowerCmd === 'clear') {
      setTerminalHistory([]);
      setInputVal('');
      return;
    }

    if (lowerCmd === 'help') {
      newHistory.push(
        { text: 'Available commands:', type: 'success' },
        { text: '  help       Display list of available commands', type: 'output' },
        { text: '  ls         List directory nodes', type: 'output' },
        { text: '  neofetch   Display system specifications profile', type: 'output' },
        { text: '  clear      Purge terminal output history', type: 'output' },
        { text: '  docker ps  List mock running containers', type: 'output' },
        { text: '  ssh        Simulate connection to client', type: 'output' },
      );
    } else if (lowerCmd === 'ls') {
      newHistory.push({
        text: 'bin/   client/   docker-compose.yml   docs/   server/   shared/',
        type: 'output',
      });
    } else if (lowerCmd === 'neofetch') {
      newHistory.push(
        { text: '               .,-:;//;:=,      admin@apex-server', type: 'success' },
        { text: '           . :H@@@MM@M#H/.,+%;,  -----------------', type: 'success' },
        { text: '        ,/X+ +M@@M@MM@M% - %H@H  OS: Ubuntu 22.04 LTS x86_64', type: 'success' },
        { text: '      =%@M@H -@M@@@@@M%% -@M@H   Kernel: 5.15.0-101-generic', type: 'success' },
        { text: '     H@@@M@H -@M@@@@@M%% ,@M@H   Uptime: 4 days, 12 hours', type: 'success' },
        { text: '     %@@@M@H -@M@@@@@M%% -@M@H   Shell: bash 5.1.16', type: 'success' },
        {
          text: '     -%@M@H -@M@@@@@M%% -@M@H    Terminal: Xterm.js (v0.5 preview)',
          type: 'success',
        },
        {
          text: '       /X+ +M@@M@MM@M% - %H@H    CPU: Intel Core i7-10700 (8) @ 4.80GHz',
          type: 'success',
        },
        {
          text: '           . :H@@@MM@M#H/.,+%;,  Memory: 7.42 GiB / 15.89 GiB (46%)',
          type: 'success',
        },
      );
    } else if (lowerCmd === 'docker ps') {
      newHistory.push(
        {
          text: 'CONTAINER ID   IMAGE                        STATUS          NAMES',
          type: 'output',
        },
        {
          text: 'a1b2c3d4e5f6   homeassistant/home-assistant  Up 4 days       home-assistant',
          type: 'output',
        },
        {
          text: 'f6e5d4c3b2a1   nodered/node-red:latest       Up 12 hours     node-red',
          type: 'output',
        },
        {
          text: '1a2b3c4d5e6f   grafana/grafana:latest        Up 4 days       grafana',
          type: 'output',
        },
      );
    } else if (lowerCmd === 'ssh') {
      newHistory.push({
        text: 'SSH Tunneling client requires xterm.js + WebSockets support (scheduled for v0.5).',
        type: 'error',
      });
    } else {
      newHistory.push({
        text: `bash: command not found: "${cmd}". Browser Terminal integration coming in Version 0.5`,
        type: 'error',
      });
    }

    setTerminalHistory(newHistory);
    setInputVal('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2 font-display">
          <Terminal className="h-6 w-6 text-indigo-500 animate-float" />
          Browser SSH Terminal
        </h1>
        <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-1">
          Secure terminal interface for direct host system governance and container management.
        </p>
      </div>

      {/* Info alert */}
      <div className="flex items-start space-x-3.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/5 p-4 rounded-xl border border-amber-500/20">
        <ShieldAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold uppercase tracking-wider block">
            Terminal Subsystem Coming in Version 0.5
          </span>
          <p className="text-zinc-550 dark:text-zinc-400 leading-relaxed font-sans">
            The final release will embed full xterm.js containers bound directly to active SSH
            credentials. In the meantime, feel free to run emulator commands inside the sandboxed
            prompt below (e.g., `help`, `ls`, `neofetch`, `docker ps`).
          </p>
        </div>
      </div>

      {/* Terminal Board */}
      <Card className="border border-border rounded-xl overflow-hidden font-mono text-xs shadow-[0_15px_40px_rgba(0,0,0,0.15)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
        <CardHeader className="bg-zinc-950 px-5 py-3 border-b border-zinc-900/60 flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="h-3 w-3 rounded-full bg-rose-500 border border-rose-600/30"></span>
            <span className="h-3 w-3 rounded-full bg-amber-500 border border-amber-600/30"></span>
            <span className="h-3 w-3 rounded-full bg-emerald-500 border border-emerald-600/30"></span>
            <span className="text-[10px] text-zinc-500 font-semibold font-mono pl-2">
              admin@apex-server:~
            </span>
          </div>
          <Cpu className="h-4.5 w-4.5 text-zinc-700" />
        </CardHeader>

        <CardContent
          className="p-6 h-[420px] overflow-y-auto cursor-text text-zinc-300 crt-monitor flex flex-col justify-between"
          onClick={focusInput}
        >
          <div className="crt-scanline" />
          <div className="space-y-1.5 z-10">
            {terminalHistory.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.type === 'input'
                    ? 'text-cyan-400 font-semibold'
                    : line.type === 'error'
                      ? 'text-rose-400'
                      : line.type === 'success'
                        ? 'text-emerald-400'
                        : 'text-zinc-400'
                }
              >
                {line.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Prompt line */}
          <form onSubmit={handleCommand} className="flex items-center mt-3 z-10">
            <span className="text-emerald-500 font-bold mr-2 select-none">
              admin@apex-server:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-transparent text-emerald-300 focus:outline-none caret-emerald-400 font-mono"
              autoFocus
            />
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SshPage;
