

import { useState } from "react";
import EmailModal from "../components/EmailModal";
import UpdateForm from "../components/UpdateForm";
import { defaultChartData, defaultSadPathData } from "../utils/dummyData";
import { supabase } from "../services/supabaseClient";
import CallDurationChart from "../components/CallDurationChart";
import ChartCard from "../components/ChartCard";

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


function getSadPathChartData(weekData: ChartItem[]) {
  if (!weekData || weekData.length === 0) {
    return defaultSadPathData;
  }

  // Initialize totals with static template
  const totals: { [name: string]: { value: number; color?: string } } = {};

  defaultSadPathData.forEach(item => {
    totals[item.name] = { value: 0, color: item.color };
  });

  // Sum Mon–Fri
  weekData.forEach(day => {
    day.sadPath.forEach(sp => {
      if (totals[sp.name]) {
        totals[sp.name].value += sp.value;
      }
    });
  });

  // Convert back to array
  return Object.keys(totals).map(k => ({
    name: k,
    value: totals[k].value,
    color: totals[k].color,
  }));
}


export default function Home() {
  const [chartData, setChartData] = useState<ChartItem[]>(
    defaultChartData.map((d) => ({
      ...d,
      sadPath: defaultSadPathData.map((s) => ({ ...s })), // deep copy
    }))
  );
  const [userEmail, setUserEmail] = useState("");
  const [showEmailModal, setShowEmailModal] = useState(true);


  // const handleEmailSubmit = async (email: string) => {
  //   setUserEmail(email);
  //   setShowEmailModal(false);

  //   const { data } = await supabase
  //     .from("chart_values")
  //     .select("*")
  //     .eq("email", email)
  //     .maybeSingle();

  //   if (data) setChartData(data.values);
  // };

  const handleEmailSubmit = async (email: string) => {
    setUserEmail(email);
    setShowEmailModal(false);

    const { data, error } = await supabase
      .from("chart_values")
      .select("*")
      .eq("email", email)
      .order("updated_at", { ascending: false })
      .limit(1);
      // .single();

      console.log("fetch data", data)
    if (error) {
      console.log("No saved data, using defaults");
      return;
    }

    if (!data || data.length === 0) {
      console.log("No saved data, using default");
      return;
    }

    console.log("Fetched:", data[0]);

    if (data[0]?.values) {
      setChartData(data[0].values);
    }
    // if (data?.values) {
    //   setChartData(data.values);
    // }
  };

  const saveValues = async (values: ChartItem[]) => {
    await supabase.from("chart_values").upsert({
      email: userEmail,
      values: values,
    });
    setChartData(values);
    alert("Saved ✅");
  };

  return (
    <div className="p-10 text-white">
      {showEmailModal && <EmailModal onSubmit={handleEmailSubmit} />}

      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Voice Agent Call Analytics
      </h1>

      <CallDurationChart data={chartData} />

      <ChartCard title="Sad Path Analysis" data={getSadPathChartData(chartData)} />

      <UpdateForm initial={chartData} onSave={saveValues} />
    </div>
  );
}
