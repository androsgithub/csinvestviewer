import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import { v4 as uuid } from 'uuid';
import type { Item } from '../types/item';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './ui/select';

export function AddItemModal() {
  const [items, setItems] = useLocalStorage<Item[]>('cs2-items', []);
  const [open, setOpen] = useState(false);
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const item: Item = {
      id: uuid(),
      title: formData.get('item-name')?.toString() ?? '',
      link: formData.get('item-url')?.toString() ?? '',
      image: formData.get('item-image')?.toString() ?? '',
      tags: [formData.get('item-tag')?.toString() ?? ''],
      quantity: parseFloat(formData.get('item-qtd')?.toString() ?? '0'),
      buyPrice: parseFloat(formData.get('item-buy-price')?.toString() ?? '0'),
      lowestPrice: 0,
      medianPrice: 0,
      volume: 0
    };
    setItems([...items, item]);
    setOpen(false);
  }
  return (
    <Dialog onOpenChange={setOpen} open={open} modal>
      <DialogTrigger>
        <Button onClick={() => setOpen(true)}>
          <Plus /> Adicionar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionando novo item</DialogTitle>
          <DialogDescription>Coloque os dados para adicionar um novo item a lista.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="flex flex-col gap-2">
            <div className="flex items-end justify-between gap-2">
              <div className="flex-1">
                <Label>Nome do Item:</Label>
                <Input required name="item-name" placeholder="Adesivo | FURIA (Brilhante) | CRM 2020" />
              </div>
              <Select name="item-tag" required>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Tipo</SelectLabel>
                    <SelectItem value="Purpurinado">Purpurinado</SelectItem>
                    <SelectItem value="Brilhante">Brilhante</SelectItem>
                    <SelectItem value="Dourado">Dourado</SelectItem>
                    <SelectItem value="Holográfico">Holográfico</SelectItem>
                    <SelectItem value="Papel">Papel</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <Label>Url do item:</Label>
                <Input
                  required
                  name="item-url"
                  placeholder="https://steamcommunity.com/market/listings/730/Sticker%20%7C%20FURIA%20(Foil)%20%7C%202020%20RMR?l=brazilian"
                />
              </div>
              <div className="flex-1">
                <Label>Url da imagem:</Label>
                <Input
                  required
                  name="item-image"
                  placeholder="https://community.fastly.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjNisJynHtwY68pLm42bhThT90Me4qXde7qT4MaZpd_LCWDWRxLdw6eNqHHnjkxklsGiHntf9dijCbVA-Sswn-qadNig/360fx360f"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <Label>Quantidade de itens:</Label>
                <Input required name="item-qtd" placeholder="32" type="number" step={0.01} min={1} defaultValue={0} />
              </div>
              <div className="flex-1">
                <Label>Valor pago:</Label>
                <Input
                  required
                  name="item-buy-price"
                  placeholder="1.50"
                  type="number"
                  step={0.01}
                  min={0.01}
                  defaultValue={0}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Adicionar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
