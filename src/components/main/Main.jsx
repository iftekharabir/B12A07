import React, { Suspense } from 'react';
import Container from '../container/Container';
import CustomerTickets from './CustomerTickets';
import TaskStatus from './TaskStatus';

const Main = ({ onAddTask, tasks, onCompleteTask, tickets, resolvedTasks }) => {
  return (
    <Container>
      <div className="grid grid-cols-12 gap-5 py-10">
        {/* Suspense wrapper for lazy-loaded CustomerTickets */}
        <Suspense
          fallback={
            <div className="grid col-span-12 md:col-span-9 justify-center items-center">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <CustomerTickets tickets={tickets} onAddTask={onAddTask} />
        </Suspense>

        {/* Task status section */} 
        <TaskStatus
          tasks={tasks}
          resolvedTasks={resolvedTasks}
          onCompleteTask={onCompleteTask}
        />
      </div>
    </Container>
  );
};

export default Main;
