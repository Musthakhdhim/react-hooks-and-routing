
const Search=({searchTerm, setSearchTerm})=>{
    return (
        <div>
            <input type="text" value={searchTerm} onChange={(event)=>{setSearchTerm(event.target.value)}} />
        </div>
    )
}

export default Search