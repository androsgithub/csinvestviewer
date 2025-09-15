import { Trash } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useLocalStorage } from 'usehooks-ts';
import type { Item } from '../types/item';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './ui/select';

export function ItemModal() {
  const [items, setItems] = useLocalStorage<Item[]>('cs2-items', []);
  const [searchParams, setSearchParams] = useSearchParams();
  const currentItem = items.find((item) => item.id == searchParams.get('item-id'));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!currentItem) return;
    const formData = new FormData(e.currentTarget);

    const _item: Item = {
      ...currentItem,
      id: currentItem.id,
      title: formData.get('item-name')?.toString() ?? '',
      link: formData.get('item-url')?.toString() ?? '',
      image: formData.get('item-image')?.toString() ?? '',
      tags: [formData.get('item-tag')?.toString() ?? ''],
      quantity: parseFloat(formData.get('item-qtd')?.toString() ?? '0'),
      buyPrice: parseFloat(formData.get('item-buy-price')?.toString() ?? '0')
    };
    setItems(items.map((item) => (item.id === _item.id ? _item : item)));
    onOpenChange(false);
  }
  function onOpenChange(open: boolean) {
    if (!open) {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      newSearchParams.delete('item-id');
      setSearchParams(newSearchParams);
    }
  }
  function removeItem() {
    if (!currentItem) return;
    if (confirm(`Tem certeza que deseja remover o item: ${currentItem?.title}?`)) {
      setItems(items.filter((item) => item.id !== currentItem.id));

      const newSearchParams = new URLSearchParams(searchParams.toString());
      newSearchParams.delete('item-id');
      setSearchParams(newSearchParams);
    }
  }

  if (!currentItem) return null;
  return (
    <Dialog onOpenChange={onOpenChange} open={!!currentItem} modal>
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
                <Input
                  required
                  name="item-name"
                  placeholder="Adesivo | FURIA (Brilhante) | CRM 2020"
                  defaultValue={currentItem?.title}
                />
              </div>
              <Select name="item-tag" required defaultValue={currentItem?.tags[0]}>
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
                  defaultValue={currentItem.link}
                />
              </div>
              <div className="flex-1">
                <Label>Url da imagem:</Label>
                <Input
                  required
                  name="item-image"
                  placeholder="https://community.fastly.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjNisJynHtwY68pLm42bhThT90Me4qXde7qT4MaZpd_LCWDWRxLdw6eNqHHnjkxklsGiHntf9dijCbVA-Sswn-qadNig/360fx360f"
                  defaultValue={currentItem.image}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <Label>Quantidade de itens:</Label>
                <Input
                  required
                  name="item-qtd"
                  placeholder="32"
                  type="number"
                  step={0.01}
                  min={1}
                  defaultValue={currentItem.quantity}
                />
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
                  defaultValue={currentItem.buyPrice}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Button variant="destructive" type="button" onClick={removeItem}>
              <Trash />
              Remover
            </Button>
            <div className="space-x-2">
              <Button variant="secondary" type="button" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar</Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
