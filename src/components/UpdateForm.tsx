import { useEffect, useState } from "react";

type SadPathItem = {
  name: string;
  value: number;
  color?: string;
};

type ChartItem = {
  name: string;
  calls: number;
  sadPath: SadPathItem[];
};

type UpdateFormProps = {
  initial: ChartItem[];
  onSave: (values: ChartItem[]) => void;
};

export default function UpdateForm({ initial, onSave }: UpdateFormProps) {
  // const [values, setValues] = useState<ChartItem[]>(initial);
  // const [values, setValues] = useState<ChartItem[]>(
  //   initial.map((day) => ({
  //     ...day,
  //     sadPath: day.sadPath.map((s) => ({ ...s })),
  //   }))
  // );
  
  const [values, setValues] = useState<ChartItem[]>([]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [tempSadPath, setTempSadPath] = useState<SadPathItem[]>([]);

  useEffect(() => {
    setValues(
      initial.map((day) => ({
        ...day,
        sadPath: day.sadPath.map((s) => ({ ...s })),
      }))
    );
  }, [initial]);

  const openSadPath = (index: number) => {
    setActiveIndex(index);
    // setTempSadPath(initial[index].sadPath.map((s) => ({ ...s })));
    setTempSadPath(values[index].sadPath.map((s) => ({ ...s })));
  };

  const closeSadPath = () => setActiveIndex(null);

  const updateSadPath = (index: number, val: string) => {
    const updated = [...tempSadPath];
    updated[index].value = Number(val);
    setTempSadPath(updated);
  };

  const saveSadPathChanges = () => {
    if (activeIndex === null) return;

    const updatedValues = [...values];
    updatedValues[activeIndex].sadPath = tempSadPath;
    updatedValues[activeIndex].calls = tempSadPath.reduce((sum, item) => sum + item.value, 0);

    setValues(updatedValues);
    closeSadPath();
  };

  return (
    <div className="mt-6 bg-gray-900 p-6 rounded-xl border border-gray-700 text-white">
      <h2 className="text-lg mb-4 font-bold">Update Weekday Calls</h2>

      {values.map((day, i) => (
        <div
          key={i}
          className="flex justify-between items-center mb-2 border-b border-gray-700 p-2"
        >
          <div>
            <span className="font-semibold">{day.name}:</span> {day.calls} calls
          </div>
          <button
            className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700"
            onClick={() => openSadPath(i)}
          >
            ⋮
          </button>
        </div>
      ))}

      {activeIndex !== null && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl w-96 text-white">
            <h3 className="text-lg font-bold mb-4">{values[activeIndex].name} Sad Path</h3>

            {tempSadPath.map((s, j) => (
              <div key={j} className="flex justify-between mb-2">
                <span>{s.name}</span>
                <input
                  type="number"
                  value={s.value}
                  onChange={(e) => updateSadPath(j, e.target.value)}
                  className="w-20 p-1 bg-gray-700 text-white rounded border border-gray-500"
                />
              </div>
            ))}

            <div className="flex justify-end mt-4">
              <button
                className="bg-gray-600 px-4 py-2 rounded mr-2"
                onClick={closeSadPath}
              >
                Cancel
              </button>
              <button
                className="bg-green-600 px-4 py-2 rounded"
                onClick={saveSadPathChanges}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        className="w-full mt-4 bg-blue-600 p-2 rounded"
        onClick={() => onSave(values)}
      >
        Save All
      </button>
    </div>
  );
}
