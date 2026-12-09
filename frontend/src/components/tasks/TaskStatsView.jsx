import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import ExpandableTaskBreakdown from './ExpandableTaskBreakdown';
import StatCard from '../ui/StatCard';

const TaskStatsView = () => {
    const { stats, tasks, setView } = useTaskContext();
    const overall = stats?.overall || {};
    const open = Number(overall.uncompleted_tasks) || 0; // MySQL SUM arrives as a string ("0")

    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: '32px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <button
                    onClick={() => setView('list')}
                    className="btn btn-white"
                    style={{padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px'}}
                >
                    <ArrowLeft size={16}/> Tasks
                </button>
                <h2 style={{fontSize: '2rem', fontWeight: 900, margin: 0}}>Statistics</h2>
            </div>

            {stats && (
                <>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '20px'
                    }}>
                        <StatCard value={overall.total_tasks ?? 0} label="Total Tasks" />
                        <StatCard value={overall.completed_tasks ?? 0} label="Completed" tone="accent" />
                        <StatCard value={open} label={open ? 'Still open' : 'Nothing open'} tone={open ? 'danger' : 'success'} />
                        <StatCard value={`${overall.total_duration != null ? Number(overall.total_duration).toFixed(1) : '0'}h`} label="Total Hours" />
                    </div>

                    <ExpandableTaskBreakdown
                        tasks={tasks}
                        activeCount={stats?.overall?.uncompleted_tasks}
                        completedCount={stats?.overall?.completed_tasks}
                        totalCount={stats?.overall?.total_tasks}
                        variant="desktop"
                    />
                </>
            )}
        </div>
    );
};

export default TaskStatsView;
