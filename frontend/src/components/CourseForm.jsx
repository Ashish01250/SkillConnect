import { useState } from "react";
import { Link } from "react-router-dom";
import { Save, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function CourseForm({
    initialData,
    onSubmit,
    submitting,
    buttonText = "Save Course"
}) {

    const [formData, setFormData] = useState({
        title: initialData?.title ?? "",
        category: initialData?.category ?? "",
        description: initialData?.description ?? "",
        duration: initialData?.duration ?? "",
        trainer: initialData?.trainer ?? "",
        fee: initialData?.fee ?? ""
    });

    const handleChange = e => {

        setFormData(previous => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = e => {

        e.preventDefault();

        const courseData = {
            title: formData.title.trim(),
            category: formData.category.trim(),
            description: formData.description.trim(),
            duration: formData.duration.trim(),
            trainer: formData.trainer.trim(),
            fee: Number(formData.fee)
        };

        if (
            !courseData.title ||
            !courseData.category ||
            !courseData.description ||
            !courseData.duration ||
            !courseData.trainer
        ) {
            toast.error("Please complete all fields");
            return;
        }

        if (
            formData.fee === "" ||
            !Number.isFinite(courseData.fee) ||
            courseData.fee <= 0
        ) {
            toast.error("Please enter a valid positive course fee");
            return;
        }

        onSubmit(courseData);
    };

    const inputClass =
        "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6"
        >

            <div>

                <label htmlFor="title" className="block font-medium mb-2">
                    Course Title *
                </label>

                <input
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Advanced Java Development"
                    className={inputClass}
                    required
                />

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                    <label htmlFor="category" className="block font-medium mb-2">
                        Category *
                    </label>

                    <input
                        id="category"
                        name="category"
                        type="text"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Programming"
                        className={inputClass}
                        required
                    />

                </div>

                <div>

                    <label htmlFor="trainer" className="block font-medium mb-2">
                        Trainer Name *
                    </label>

                    <input
                        id="trainer"
                        name="trainer"
                        type="text"
                        value={formData.trainer}
                        onChange={handleChange}
                        placeholder="Enter trainer name"
                        className={inputClass}
                        required
                    />

                </div>

                <div>

                    <label htmlFor="duration" className="block font-medium mb-2">
                        Duration *
                    </label>

                    <input
                        id="duration"
                        name="duration"
                        type="text"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="e.g. 12 Weeks"
                        className={inputClass}
                        required
                    />

                </div>

                <div>

                    <label htmlFor="fee" className="block font-medium mb-2">
                        Course Fee (₹) *
                    </label>

                    <input
                        id="fee"
                        name="fee"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={formData.fee}
                        onChange={handleChange}
                        placeholder="e.g. 4999"
                        className={inputClass}
                        required
                    />

                </div>

            </div>

            <div>

                <label htmlFor="description" className="block font-medium mb-2">
                    Description *
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe what students will learn..."
                    rows={6}
                    className={inputClass}
                    required
                />

            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-6">

                <Link
                    to="/admin/courses"
                    className="border border-slate-300 px-6 py-3 rounded-lg hover:bg-slate-50"
                >

                    Cancel

                </Link>

                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 disabled:opacity-60"
                >

                    {submitting ? (

                        <>
                            <LoaderCircle
                                size={20}
                                className="animate-spin"
                            />

                            Saving...
                        </>

                    ) : (

                        <>
                            <Save size={20} />

                            {buttonText}
                        </>

                    )}

                </button>

            </div>

        </form>
    );
}