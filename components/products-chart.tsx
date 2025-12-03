"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

interface ChartData {
    week: string;
    products: number;
}

export default function ProductsChart({ data }: { data: ChartData[] }) {
    return (
        <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#586a5d50" />

                    <XAxis
                        dataKey="week"
                        stroke="#cdd1c3"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                    />

                    <YAxis
                        dataKey="products"
                        stroke="#cdd1c3"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        allowDecimals={false}
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1f352d",
                            border: "1px solid #586a5d",
                            color: "#cdd1c3",
                        }}
                        wrapperStyle={{
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
                            borderRadius: "8px",
                        }}
                        cursor={{ stroke: "#8bc9a5", strokeWidth: 1 }}
                    />

                    <defs>
                        <filter id="glow" height="300%" width="300%" x="-50%" y="-50%">
                            <feDropShadow
                                dx="0"
                                dy="0"
                                stdDeviation="8"
                                floodColor="#8bc9a5"
                                floodOpacity="0.8"
                            />
                        </filter>

                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8bc9a5" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#1f352d" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <Area
                        type="monotone"
                        dataKey="products"
                        fill="url(#areaGradient)"
                        stroke="none"
                        filter="url(#glow)"
                        tooltipType="none"
                    />

                    {/* Clean Line on the Top */}
                    <Area
                        type="monotone"
                        dataKey="products"
                        stroke="#8bc9a5"
                        strokeWidth={2}
                        fill="none"
                        dot={{ fill: "#8bc9a5", r: 2 }}
                        activeDot={{ fill: "#8bc9a5", r: 4 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}


