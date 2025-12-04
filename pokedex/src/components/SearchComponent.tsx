


export default function SearchComponent({handleChange} : {handleChange : (e: React.ChangeEvent<HTMLInputElement>) => void}) {
    return (
        <div className="search-bar">
            <label htmlFor="search"><i className="fa-solid fa-magnifying-glass"></i></label>
            <input onChange={handleChange} className="search-bar-input" type="text" id="search" placeholder="Rechercher"/>
        </div>
    )
}