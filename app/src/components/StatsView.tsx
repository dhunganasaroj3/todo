import { useMemo } from "react";
import type { TodoStore } from "../hooks/useTodoStore";
import { StatBlock, ProgressBar } from "../ds";
import "../styles/components/StatsView.css";

interface StatsViewProps {
  store: TodoStore;
}

export function StatsView({ store }: StatsViewProps) {
  const { state, actions } = store;

  const stats = useMemo(() => {
    return actions.getStats();
  }, [actions]);

  return (
    <div className="stats-view">
      <div className="stats-grid">
        <StatBlock
          label="Total Tasks"
          value={stats.total}
          icon="assignment"
        />
        <StatBlock
          label="Completed"
          value={stats.completed}
          icon="check_circle"
        />
        <StatBlock
          label="Completion"
          value={`${Math.round(stats.pct * 100)}%`}
          icon="trending_up"
        />
        <StatBlock
          label="Streak"
          value={stats.streak}
          icon="local_fire_department"
        />
      </div>

      <div className="stats-section">
        <h2>Tasks per project</h2>
        <div className="project-stats">
          {state.projects.map((project) => {
            const projectTasks = state.tasks.filter(
              (t) => t.projectId === project.id
            );
            const completed = projectTasks.filter((t) => t.completed).length;
            const pct = projectTasks.length > 0 ? completed / projectTasks.length : 0;
            return (
              <div key={project.id} className="project-stat">
                <div className="project-stat-header">
                  <span className="project-name">{project.name}</span>
                  <span className="project-count">{Math.round(pct * 100)}%</span>
                </div>
                <ProgressBar value={pct} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
