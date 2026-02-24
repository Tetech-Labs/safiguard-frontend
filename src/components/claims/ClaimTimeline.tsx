import React from 'react';
import { CheckCircle, Clock, AlertTriangle, XCircle } from 'lucide-react';
import clsx from 'clsx';

interface TimelineStep {
  label: string;
  description: string;
  status: 'completed' | 'current' | 'pending' | 'failed';
  timestamp?: string;
}

interface ClaimTimelineProps {
  steps: TimelineStep[];
}

const stepConfig = {
  completed: {
    icon: CheckCircle,
    iconColor: 'text-green-600',
    lineColor: 'bg-green-600',
    bgColor: 'bg-green-50',
  },
  current: {
    icon: Clock,
    iconColor: 'text-safi-secondary',
    lineColor: 'bg-gray-300',
    bgColor: 'bg-safi-secondary-50',
  },
  pending: {
    icon: Clock,
    iconColor: 'text-gray-400',
    lineColor: 'bg-gray-200',
    bgColor: 'bg-gray-50',
  },
  failed: {
    icon: XCircle,
    iconColor: 'text-red-600',
    lineColor: 'bg-red-300',
    bgColor: 'bg-red-50',
  },
};

const ClaimTimeline: React.FC<ClaimTimelineProps> = ({ steps }) => {
  return (
    <div className="space-y-0">
      {steps.map((step, index) => {
        const config = stepConfig[step.status];
        const Icon = config.icon;
        const isLast = index === steps.length - 1;

        return (
          <div key={index} className="relative flex gap-4">
            {/* Timeline Line & Icon */}
            <div className="flex flex-col items-center">
              <div className={clsx('rounded-full p-1', config.bgColor)}>
                <Icon className={clsx('h-5 w-5', config.iconColor)} />
              </div>
              {!isLast && (
                <div
                  className={clsx('h-full w-0.5', config.lineColor)}
                  style={{ minHeight: '2rem' }}
                />
              )}
            </div>

            {/* Content */}
            <div className="pb-6">
              <p className="font-medium text-gray-900">{step.label}</p>
              <p className="text-sm text-gray-500">{step.description}</p>
              {step.timestamp && (
                <p className="mt-0.5 text-xs text-gray-400">{step.timestamp}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ClaimTimeline;
