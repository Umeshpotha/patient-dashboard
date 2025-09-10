export const getIssueTagColor = (issue: string): string => {
    const colors: { [key: string]: string } = {
        'Allergic reaction': 'bg-blue-100 text-blue-800 border border-blue-200',
        'Broken arm': 'bg-gray-100 text-gray-800 border border-gray-200',
        'Ear infection': 'bg-purple-100 text-purple-800 border border-purple-200',
        'Fever': 'bg-red-100 text-red-800 border border-red-200',
        'Headache': 'bg-orange-100 text-orange-800 border border-orange-200',
        'Rash': 'bg-pink-100 text-pink-800 border border-pink-200',
        'Sinusitis': 'bg-cyan-100 text-cyan-800 border border-cyan-200',
        'Sore throat': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        'Sprained ankle': 'bg-green-100 text-green-800 border border-green-200',
        'Stomach ache': 'bg-indigo-100 text-indigo-800 border border-indigo-200'
    };
    return colors[issue] || 'bg-slate-100 text-slate-800 border border-slate-200';
};
