import React, { useState } from 'react';
import { Newspaper, Globe, ExternalLink, Clock, RefreshCw } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import SearchBar from '../../components/ui/SearchBar';

const articles = [
    { id: 1, title: 'India Launches New Digital Infrastructure Initiative', source: 'Economic Times', category: 'Technology', summary: 'The government has announced a new $5B digital infrastructure program aimed at modernizing public services...', url: '#', publishedAt: '2026-02-12T08:00:00Z', imageColor: 'from-blue-400 to-cyan-400' },
    { id: 2, title: 'Global Cloud Market Expected to Reach $1.5T by 2030', source: 'Gartner Report', category: 'Industry', summary: 'New research indicates accelerated cloud adoption across enterprises with multi-cloud strategies...', url: '#', publishedAt: '2026-02-11T14:00:00Z', imageColor: 'from-purple-400 to-pink-400' },
    { id: 3, title: 'AI Regulation Framework Proposed by EU', source: 'Reuters', category: 'Policy', summary: 'The European Union has proposed comprehensive AI regulation affecting enterprise software vendors...', url: '#', publishedAt: '2026-02-11T10:00:00Z', imageColor: 'from-orange-400 to-red-400' },
    { id: 4, title: 'Cybersecurity Threats Rise 40% in Enterprise Sector', source: 'TechCrunch', category: 'Security', summary: 'New report highlights increasing sophistication of attacks targeting enterprise SaaS platforms...', url: '#', publishedAt: '2026-02-10T16:00:00Z', imageColor: 'from-red-400 to-rose-500' },
    { id: 5, title: 'Remote Work Productivity Myths Debunked', source: 'Harvard Business Review', category: 'Workplace', summary: 'Large-scale study shows hybrid workers are equally or more productive than full-time office workers...', url: '#', publishedAt: '2026-02-10T09:00:00Z', imageColor: 'from-green-400 to-emerald-500' },
    { id: 6, title: 'Tech Hiring Trends for 2026', source: 'LinkedIn News', category: 'Industry', summary: 'AI/ML engineers and cloud architects are the most sought-after roles for the coming year...', url: '#', publishedAt: '2026-02-09T12:00:00Z', imageColor: 'from-sky-400 to-blue-500' },
];

const cats = ['All', 'Technology', 'Industry', 'Policy', 'Security', 'Workplace'];

export default function NewsFeed() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = articles.filter(a => (category === 'All' || a.category === category) && a.title.toLowerCase().includes(search.toLowerCase()));

    const timeAgo = (dateStr) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const hrs = Math.floor(diff / 3600000);
        return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
    };

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div><h1 className="text-xl md:text-2xl font-bold text-gray-900">News Feed</h1><p className="text-sm text-gray-500 mt-1">Curated industry news from trusted sources</p></div>
                <Button variant="outline" className="gap-2"><RefreshCw className="w-4 h-4" /> Refresh</Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <SearchBar value={search} onChange={setSearch} placeholder="Search news..." className="flex-1 max-w-md" />
                <div className="flex gap-1 overflow-x-auto">
                    {cats.map(c => (<button key={c} onClick={() => setCategory(c)} className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${category === c ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:bg-gray-100'}`}>{c}</button>))}
                </div>
            </div>

            {/* Featured */}
            {filtered[0] && (
                <a href={filtered[0].url} target="_blank" rel="noopener" className="block group">
                    <div className="relative rounded-2xl overflow-hidden">
                        <div className={`h-48 md:h-64 bg-gradient-to-br ${filtered[0].imageColor} flex items-end`}>
                            <div className="w-full p-6 bg-gradient-to-t from-black/60 to-transparent">
                                <Badge variant="info" className="mb-2">{filtered[0].category}</Badge>
                                <h2 className="text-lg md:text-xl font-bold text-white group-hover:underline underline-offset-4">{filtered[0].title}</h2>
                                <p className="text-sm text-white/80 mt-1">{filtered[0].source} • {timeAgo(filtered[0].publishedAt)}</p>
                            </div>
                        </div>
                    </div>
                </a>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.slice(1).map(article => (
                    <a key={article.id} href={article.url} target="_blank" rel="noopener" className="group">
                        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                            <div className={`h-3 bg-gradient-to-r ${article.imageColor}`} />
                            <div className="p-5 space-y-3">
                                <div className="flex items-center justify-between">
                                    <Badge variant="default">{article.category}</Badge>
                                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(article.publishedAt)}</span>
                                </div>
                                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary-700 transition-colors line-clamp-2">{article.title}</h3>
                                <p className="text-xs text-gray-500 line-clamp-2">{article.summary}</p>
                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-xs font-medium text-gray-600 flex items-center gap-1"><Globe className="w-3 h-3" />{article.source}</span>
                                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                                </div>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}
