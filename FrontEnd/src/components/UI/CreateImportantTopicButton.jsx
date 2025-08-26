import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

const CreateImportantTopicButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/important-topics/create")}
      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
    >
      <FiPlus className="w-5 h-5 mr-2" />
      Create Important Topic
    </button>
  );
};

export default CreateImportantTopicButton;
