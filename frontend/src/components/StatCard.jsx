export default function StatCard({
    title,
    value,
    icon: Icon,
    color = "blue"
}) {

    const colors = {
        blue: "bg-blue-100 text-blue-600",
        green: "bg-green-100 text-green-600",
        purple: "bg-purple-100 text-purple-600",
        orange: "bg-orange-100 text-orange-600"
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                        {value}
                    </h2>

                </div>

                <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color] || colors.blue}`}
                >

                    <Icon size={25} />

                </div>

            </div>

        </div>
    );
}