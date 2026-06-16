export type ItemType = 'Fruit' | 'Vegetable'

export interface Item {
  type: ItemType
  name: string
}

export interface ColumnItem extends Item {
  addedAt: number
}
