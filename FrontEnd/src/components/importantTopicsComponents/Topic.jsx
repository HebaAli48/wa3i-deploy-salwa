import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TopicLayout from "../UI/TopicLayout";
import { getImportantTopicById } from "../../apis/importantTopicApi";

export const Topic = () => {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const response = await getImportantTopicById(id);
        console.log("🚀 ~ fetchTopic ~ response:", response);
        setTopic(response.data.importantTopic);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTopic();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  // if (error) return <div className="p-8 text-red-500">Error: {error}</div>;
  if (!topic) return <div className="p-8">No topic found</div>;

  return <TopicLayout topic={topic} />;
};
