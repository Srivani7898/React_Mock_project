
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3001";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      if (!user?.email) {
        setLoading(false);
        return;
      }

      try {
        setError("");

        const userResponse = await fetch(
          `${API_URL}/users?email=${encodeURIComponent(user.email)}`
        );

        if (!userResponse.ok) {
          throw new Error("Unable to fetch user details");
        }

        const users = await userResponse.json();
        const loggedInUser = users[0];

        if (!loggedInUser) {
          throw new Error("User not found in db.json");
        }

        setCurrentUser(loggedInUser);

        const taskResponse = await fetch(`${API_URL}/tasks`);

        if (!taskResponse.ok) {
          throw new Error("Unable to fetch tasks");
        }

        const allTasks = await taskResponse.json();

        const userTasks = allTasks.filter((item) =>
          loggedInUser.task.some(
            (taskId) => String(taskId) === String(item.id)
          )
        );

        setTasks(userTasks);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [user]);

  function handleLogout() {
    setUser(null);
    navigate("/login");
  }

  async function handleAddTask(e) {
    e.preventDefault();

    if (!taskInput.trim() || !currentUser) return;

    try {
      setError("");

      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          task: taskInput.trim(),
          status: "pending"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const newTask = await response.json();

      const updatedTaskIds = [
        ...currentUser.task,
        newTask.id
      ];

      const userResponse = await fetch(
        `${API_URL}/users/${currentUser.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            task: updatedTaskIds
          })
        }
      );

      if (!userResponse.ok) {
        throw new Error("Failed to update user tasks");
      }

      const updatedUser = await userResponse.json();

      setCurrentUser(updatedUser);
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setTaskInput("");
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleToggleTask(id) {
    const selectedTask = tasks.find(
      (item) => String(item.id) === String(id)
    );

    if (!selectedTask) return;

    const updatedStatus =
      selectedTask.status === "pending"
        ? "completed"
        : "pending";

    try {
      setError("");

      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          status: updatedStatus
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          String(item.id) === String(id) ? updatedTask : item
        )
      );
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDeleteTask(id) {
    try {
      setError("");

      const updatedTaskIds = currentUser.task.filter(
        (taskId) => String(taskId) !== String(id)
      );

      const userResponse = await fetch(
        `${API_URL}/users/${currentUser.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            task: updatedTaskIds
          })
        }
      );

      if (!userResponse.ok) {
        throw new Error("Failed to update user tasks");
      }

      const updatedUser = await userResponse.json();

      const taskResponse = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE"
      });

      if (!taskResponse.ok) {
        throw new Error("Failed to delete task");
      }

      setCurrentUser(updatedUser);

      setTasks((prevTasks) =>
        prevTasks.filter(
          (item) => String(item.id) !== String(id)
        )
      );
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        <div className="flex justify-end mb-6">
          <button
            type="button"
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          My Profile
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}

        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">
            Profile Details
          </h2>

          {currentUser ? (
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Name:</span>{" "}
                {currentUser.name}
              </p>

              <p>
                <span className="font-semibold">Email:</span>{" "}
                {currentUser.email}
              </p>
            </div>
          ) : (
            <p className="text-gray-500">
              User details not found.
            </p>
          )}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">
            Add New Task
          </h2>

          <form onSubmit={handleAddTask} className="flex gap-3">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Enter your task"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              disabled={!currentUser}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              Add
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4">
            My Tasks ({tasks.length})
          </h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">
              No tasks added yet.
            </p>
          ) : (
            <div className="space-y-3">
              {tasks.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border border-gray-200 p-3 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.status === "completed"}
                      onChange={() => handleToggleTask(item.id)}
                    />

                    <span
                      className={
                        item.status === "completed"
                          ? "line-through text-gray-400"
                          : "text-gray-700"
                      }
                    >
                      {item.task}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">
                      {item.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleDeleteTask(item.id)}
                      className="text-red-500 hover:text-red-700 font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Profile;
