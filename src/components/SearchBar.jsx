import { FaLocationDot, FaMagnifyingGlass } from 'react-icons/fa6';
import { useState } from 'react';

const SearchBar = ({ city, setCity, onSearch }) => {
  const [error, setError] = useState(false);

  const handleValidation = () => {
    if (!city.trim()) {
      setError(true);
      setTimeout(() => setError(false), 2000);
    } else {
      setError(false);
      onSearch(); 
    }
  };

  return (
    <div className="mb-4">
      <div 
        className={`flex items-center p-2.5 border-2 rounded-lg bg-transparent transition-colors duration-300 ${
          error ? 'border-red-500 animate-pulse' : 'border-[#a0a7a7]'
        }`}
      >
        <FaLocationDot className={`text-xl mr-2 ${error ? 'text-red-500' : 'text-white'}`} />
        
        <input
          type="text"
          placeholder={error ? "Please enter a city..." : "Search.."}
          className="flex-1 bg-transparent border-none outline-none text-base text-white placeholder:text-gray-300"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (error) 
              setError(false); 
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleValidation()}
        />

        <FaMagnifyingGlass
          className="text-xl ml-2 text-white cursor-pointer hover:scale-110 transition-transform" 
          onClick={handleValidation} 
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 ml-1">City name cannot be empty</p>
      )}
    </div>
  );
};

export default SearchBar;