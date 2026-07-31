import React, { useState } from 'react';
import { useServices } from '../../lib/api';
import ServiceCard from './ServiceCard';
import { Layers, Loader2 } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { data: services, isLoading, error } = useServices();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center space-y-2">
        <span className="text-xs text-rose-500 font-semibold uppercase tracking-wider">
          CRITICAL CONNECTION FAIL
        </span>
        <span className="text-sm text-zinc-400 font-medium font-mono">
          {(error as Error).message}
        </span>
      </div>
    );
  }

  const categories = [
    { label: 'All Services', value: 'all' },
    { label: 'Core', value: 'core' },
    { label: 'Automation', value: 'home-automation' },
    { label: 'Monitoring', value: 'monitoring' },
    { label: 'Networking', value: 'networking' },
  ];

  const filteredServices = services?.filter(
    (s) => activeCategory === 'all' || s.category === activeCategory,
  );

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 border-b border-zinc-900 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-2 font-display">
            <Layers className="h-6 w-6 text-indigo-400" />
            System Services
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Monitor running microservices and connect to dashboards hosted on the Apex node.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-1 bg-zinc-950/60 p-1 border border-zinc-900 rounded-xl max-w-max">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-tight transition-all duration-300 ${
                activeCategory === cat.value
                  ? 'bg-zinc-900 text-indigo-400 shadow-sm border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredServices?.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {filteredServices?.length === 0 && (
        <div className="text-center py-16 border border-dashed border-zinc-900 rounded-2xl bg-zinc-950/10">
          <span className="text-xs text-zinc-500 font-mono">
            NO ACTIVE INSTANCES DISCOVERED UNDER THIS FILTER
          </span>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
