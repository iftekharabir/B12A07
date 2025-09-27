import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/header/Header';
import Banner from './components/banner/Banner';
import Main from './components/main/Main';
import Footer from './components/footer/Footer';
import { ToastContainer, toast } from 'react-toastify';

const fetchTicket = async () => {
  const res = await fetch("/TicketsData.json");
  return res.json();
};

function App() {
  const [tickets, setTickets] = useState([]);         // All available tickets 
  const [tasks, setTasks] = useState([]);             // Selected tasks
  const [resolvedTasks, setResolvedTasks] = useState([]);

  useEffect(() => {
    fetchTicket().then((data) => setTickets(data));
  }, []);

  // Add ticket to tasks 
  const onAddTask = (ticket) => {
    setTasks((prev) => [...prev, ticket]);
    toast(`Added "${ticket.title}" to Task Status!`);
    setTickets((prev) => prev.filter((t) => t.id !== ticket.id));
  };

  // Complete task 
  const onCompleteTask = (completedTask) => {
    setTasks((prev) => prev.filter((t) => t.id !== completedTask.id));
    setResolvedTasks((prev) => [...prev, completedTask]); // add to resolved
    toast.success(`Completed "${completedTask.title}"`);
  };

  return (
    <>
      <header>
        <nav className="shadow-sm">
          <Header />
        </nav>

        <section className="bg-[#F5F5F5]">
          <Banner tasks={tasks} resolvedTasks={resolvedTasks} />
        </section>
      </header>

      <main className="bg-[#F5F5F5]">
        <Main
          tickets={tickets}
          tasks={tasks}
          resolvedTasks={resolvedTasks}
          onAddTask={onAddTask}
          onCompleteTask={onCompleteTask}
        />
      </main>

      <Footer />
      <ToastContainer />
    </>
  );
}

export default App;
