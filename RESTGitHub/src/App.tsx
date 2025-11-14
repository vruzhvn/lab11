import { useState } from 'react';
import axios from 'axios';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { type ColDef } from 'ag-grid-community';
import { type ICellRendererParams } from 'ag-grid-community';

import 'ag-grid-community/styles/ag-theme-material.css';
import './App.css';

ModuleRegistry.registerModules([AllCommunityModule]);

type Repository = {
  id: number;
  full_name: string;
  html_url: string;
};

function App() {
  const [keyword, setKeyword] = useState('');
  const [repodata, setRepodata] = useState<Repository[]>([]);

  const handleClick = () => {
    if (keyword.trim() === '') return; 
    axios.get<{ items: Repository[] }>(`https://api.github.com/search/repositories?q=${keyword}`)
      .then(response => setRepodata(response.data.items))
      .catch(err => console.error(err));
  };

  const columnDefs: ColDef[] = [
    { field: 'id', sortable: true, filter: true },
    { field: 'full_name', sortable: true, filter: true },
    { field: 'html_url', sortable: true, filter: true },
    {
      field: 'full_name',
      cellRenderer: (params: ICellRendererParams) => (
        <button onClick={() => alert(params.value)}>Press me</button>
      ),
    },
  ];

  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="Enter repository keyword"
          onKeyDown={e => {
            if (e.key === 'Enter') {
              handleClick();
            }
          }}
        />
        <button onClick={handleClick}>Fetch</button>
      </div>

      <div className="ag-theme-material" style={{ height: 500, width: 850 }}>
        <AgGridReact
          rowData={repodata}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={8}
        />
      </div>
    </>
  );
}

export default App;
