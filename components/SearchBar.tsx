export const SearchBar = ({ onSearch }: { onSearch: (val: string) => void }) => (
  <input 
    type="text" 
    placeholder="Pesquisar..."
    onChange={(e) => onSearch(e.target.value)}
    className="w-full bg-[#1a1423] border border-purple-900 p-4 rounded-xl text-white mb-6 focus:ring-2 focus:ring-purple-700 outline-none transition"
  />
);