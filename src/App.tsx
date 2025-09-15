import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ColumnDef } from '@tanstack/react-table';
import axios from 'axios';
import currency from 'currency.js';
import { ExternalLink, Pen, RefreshCw, Scale, TrendingDown, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useInterval, useLocalStorage } from 'usehooks-ts';
import { DataTable } from './components/data-table/data-table';
import { DataTableFilter } from './components/data-table/data-table-filter';
import { ModeToggle } from './components/mode-toggle';
import { Card, CardContent, CardDescription, CardTitle } from './components/ui/card';
import type { Item } from './types/item';

const separator: ColumnDef<Item> = {
  header: <div className="h-12 w-px rounded-full bg-neutral-200 font-medium dark:bg-neutral-800" />,
  accessorKey: 'link',
  enableSorting: false,
  cell: () => <div className="h-12 w-px rounded-full bg-neutral-200 font-medium dark:bg-neutral-800" />,
  meta: {
    width: 8
  }
};

const columns: ColumnDef<Item>[] = [
  {
    header: '',
    accessorKey: 'image',
    cell: ({ row }) => <img src={row.getValue('image')} className="size-12" />,
    enableSorting: false,
    meta: { width: 64 }
  },
  {
    header: 'Title',
    accessorKey: 'title',
    cell: ({ row }) => <div className="text-xs font-medium">{row.getValue('title')}</div>,
    meta: {
      maxWidth: 100,
      fontWeight: 'semibold',
      truncate: true,
      tooltip: 'Click to sort keywords alphabetically'
    }
  },

  {
    header: 'Tags',
    accessorKey: 'tags',
    cell: ({ row }) => {
      const intents = row.getValue('tags') as string[];

      return intents.map((tag) => <Badge>{tag}</Badge>);
    },
    meta: {
      filterVariant: 'select'
    },
    filterFn(row, columnId, filterValue) {
      const isTagPresent = (row.getValue(columnId) as string[]).includes(filterValue);
      return isTagPresent;
    }
  },
  { ...separator },
  {
    header: 'Quantity',
    accessorKey: 'quantity',
    cell: ({ row }) => <div>{row.getValue('quantity')}</div>,
    meta: {
      filterVariant: 'range',
      width: 80,
      fontWeight: 'medium'
    }
  },
  {
    header: 'Buy Price',
    accessorKey: 'buyPrice',
    cell: ({ row }) => {
      const volume = Number.parseInt(row.getValue('buyPrice'));

      return new Intl.NumberFormat('pt-BR', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(volume);
    },
    meta: {
      filterVariant: 'range',
      width: 100,
      fontWeight: 'medium',
      format: (value: number) => `R$${value.toFixed(2)}`
    }
  },
  { ...separator },
  {
    header: 'Volume',
    accessorKey: 'volume',
    cell: ({ row }) => <Badge variant="secondary">{row.getValue('volume')}</Badge>,
    meta: {
      filterVariant: 'range',
      width: 76,
      fontWeight: 'medium'
    }
  },
  {
    header: 'Lowest Price',
    accessorKey: 'lowestPrice',
    cell: ({ row }) => (
      <Badge variant="secondary" className="bg-green-300 font-bold dark:bg-green-700">
        R${row.getValue('lowestPrice')}
      </Badge>
    ),
    meta: {
      filterVariant: 'range',
      width: 100,
      fontWeight: 'medium'
    }
  },
  {
    header: 'Median Price',
    accessorKey: 'medianPrice',
    cell: ({ row }) => (
      <Badge variant="secondary" className="bg-green-300 font-bold dark:bg-green-700">
        R${row.getValue('medianPrice')}
      </Badge>
    ),
    meta: {
      filterVariant: 'range',
      width: 100,
      fontWeight: 'medium'
    }
  },

  { ...separator },
  {
    header: 'Profit',
    accessorKey: 'link',
    cell: ({ row }) => {
      const investiment = Number(row.getValue('buyPrice')) * Number(row.getValue('quantity'));
      const actualValue = Number(row.getValue('lowestPrice')) * Number(row.getValue('quantity'));
      const profit = (actualValue / investiment - 1) * 100;
      return (
        <Badge
          variant="secondary"
          className={cn(profit > 0 ? 'bg-green-300 dark:bg-green-700' : 'bg-red-300 dark:bg-red-700', 'font-bold')}
        >
          {profit.toFixed(2)}%
        </Badge>
      );
    },
    meta: {
      filterVariant: 'range',
      width: 100,
      fontWeight: 'medium'
    }
  },
  {
    header: '',
    accessorKey: 'link',
    cell: ({ row }) => (
      <a target="_blank" href={row.getValue('link')}>
        <ExternalLink size={16} />
      </a>
    ),
    enableSorting: false,
    meta: {
      filterVariant: 'range',
      width: 32,
      fontWeight: 'medium'
    }
  },
  {
    header: '',
    accessorKey: 'id',
    cell: ({ row }) => (
      <Link to={{ search: `?item-id=${row.getValue('id')}` }}>
        <Pen size={16} />
      </Link>
    ),
    enableSorting: false,
    meta: {
      filterVariant: 'range',
      width: 32,
      fontWeight: 'medium'
    }
  }
];

import { type Table } from '@tanstack/react-table';
import { Link } from 'react-router';
import { AddItemModal } from './components/AddItemModal';
import { ItemModal } from './components/ItemModal';
import { Button } from './components/ui/button';
import { formatBRL } from './lib/currency';

function KeywordTableFilters({ table }: { table: Table<Item> }) {
  const [isSearching, setIsSearching] = useState(false);
  const [items, setItems] = useLocalStorage<Item[]>('cs2-items', []);
  useInterval(
    async () => {
      updateItems();
    },
    isSearching ? null : 120_000
  );

  async function updateItems() {
    setIsSearching(true);
    for (const i in items) {
      const item = items[i];
      await new Promise((r) => setInterval(r, 10_000));
      const itemHash = decodeURIComponent(item.link.split('/').pop()?.split('?')[0] ?? '');
      const res = await axios.get(
        'https://corsproxy.io/?' +
          encodeURIComponent(
            `https://steamcommunity.com/market/priceoverview/?appid=730&currency=7&market_hash_name=${encodeURIComponent(itemHash)}`
          ),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      const itemResponse = res.data;
      item.lowestPrice = currency(itemResponse.lowest_price, { symbol: 'R$', separator: '.', decimal: ',' }).value;
      item.medianPrice = currency(itemResponse.median_price, { symbol: 'R$', separator: '.', decimal: ',' }).value;
      item.volume = itemResponse.volume;
      setItems(items.map((item2) => (item.link === item2.link ? item : item2)));
    }
    setIsSearching(false);
  }
  return (
    <div className="flex items-end justify-between">
      <div className="flex flex-wrap gap-3">
        <DataTableFilter column={table.getColumn('title')!} className="w-44" />
        <DataTableFilter column={table.getColumn('tags')!} />
        <DataTableFilter column={table.getColumn('buyPrice')!} className="w-44" />
        <DataTableFilter column={table.getColumn('lowestPrice')!} className="w-44" />
        <DataTableFilter column={table.getColumn('medianPrice')!} className="w-44" />
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button onClick={updateItems} variant="secondary" disabled={isSearching}>
          <RefreshCw className={cn(isSearching && 'animate-spin')} /> {isSearching ? 'Carregando...' : 'Recarregar'}
        </Button>
        <AddItemModal />
      </div>
    </div>
  );
}

function App() {
  const [items] = useLocalStorage<Item[]>('cs2-items', []);

  return (
    <main className="flex h-screen max-h-screen max-w-screen items-center justify-center bg-neutral-100 p-4 dark:bg-black">
      <div className="size-full max-w-7xl rounded-2xl border border-neutral-300 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between gap-4 border-b border-neutral-300 p-2 px-4 dark:border-neutral-800">
          <h1 className="text-sm font-semibold">Counter-Strike - Invest Viewer</h1>
          <ModeToggle />
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex flex-1 gap-2">
            <Card className="w-full">
              <CardContent className="flex items-center justify-between text-end">
                <TrendingDown size={64} className="text-red-500" strokeWidth={1} />
                <div>
                  <CardDescription className="text-lg">Gasto</CardDescription>
                  <CardTitle className="text-xl">
                    R$ {items.reduce((acc, item) => acc + item.quantity * item.buyPrice, 0).toFixed(2)}
                  </CardTitle>
                </div>
              </CardContent>
            </Card>
            <Card className="w-full">
              <CardContent className="flex items-center justify-between text-end">
                <TrendingUp size={64} className="text-green-500" strokeWidth={1} />
                <div>
                  <CardDescription className="text-lg">Aporte atual</CardDescription>
                  <CardTitle className="text-xl">
                    R$ {items.reduce((acc, item) => acc + item.quantity * item.lowestPrice, 0).toFixed(2)}
                  </CardTitle>
                </div>
              </CardContent>
            </Card>
            <Card className="w-full">
              <CardContent className="flex items-center justify-between text-end">
                <Scale size={64} className="text-yellow-500" strokeWidth={1} />
                <div>
                  <CardDescription className="text-lg">Balanço</CardDescription>
                  <CardTitle
                    className={cn(
                      'text-xl',
                      formatBRL(
                        items.reduce((acc, item) => acc + item.quantity * item.lowestPrice, 0) -
                          items.reduce((acc, item) => acc + item.quantity * item.buyPrice, 0)
                      ).includes('+')
                        ? 'text-green-500'
                        : 'text-red-500'
                    )}
                  >
                    {formatBRL(
                      items.reduce((acc, item) => acc + item.quantity * item.lowestPrice, 0) -
                        items.reduce((acc, item) => acc + item.quantity * item.buyPrice, 0)
                    )}
                  </CardTitle>
                </div>
              </CardContent>
            </Card>
          </div>

          <DataTable
            columns={columns}
            data={items}
            enableFilters={true}
            filterComponent={KeywordTableFilters}
            emptyMessage="No keywords found."
          />
        </div>
      </div>
      <ItemModal />
    </main>
  );
}

export default App;
