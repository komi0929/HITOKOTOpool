import { clsx } from 'clsx';

export default function ProfileHeader() {
    return (
        <div className="fixed top-6 right-6 z-50 text-right pointer-events-none select-none">
            <h1 className="text-2xl font-bold tracking-widest text-white/90 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                HITOKOTO pool
            </h1>
            <p className="mt-2 text-sm text-white/70 leading-relaxed max-w-[250px] ml-auto font-light">
                福岡で小さな小さなスイーツ屋さんを営んでいる店主が、
                朝から早起きしてつくったアプリたちです。
            </p>
        </div>
    );
}
