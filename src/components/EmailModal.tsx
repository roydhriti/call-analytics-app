import { useState } from "react";

type EmailModalProps = {
  onSubmit: (email: string) => void;
};

export default function EmailModal({ onSubmit }: EmailModalProps) {
  // const [email, setEmail] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = () => {
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    setError("");
    onSubmit(email);
  };

  return (
    // <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[9999]">

      <div className="bg-gray-900 p-6 rounded-xl w-80">
        <h2 className="text-lg mb-4">Enter your email</h2>

        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-600"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          // onChange={(e) => setEmail(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        {/* <button
          className="w-full bg-blue-600 mt-4 p-2 rounded"
          onClick={() => onSubmit(email)}
        > */}
        <button
          onClick={handleSubmit}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md cursor-pointer disabled:bg-gray-400"
          disabled={!email.trim()}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
