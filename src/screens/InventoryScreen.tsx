import { FlatList, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { s } from '../theme';
import EquipmentRow from '../components/EquipmentRow';

type Props = { items: Equipment[]; onOpen: (item: Equipment) => void };
export default function InventoryScreen({ items, onOpen }: Props) {
  return <View style={s.fill}>
    <View style={s.page}>
      <Text style={s.heading}>Inventory</Text>
      <Text style={s.badge}>{items.length} RECORDS   /   {items.filter(i => i.available).length} AVAILABLE</Text>
    </View>
    {items.length === 0 ? (
      <Text style={[s.muted, s.page]}>No equipment in the inventory.</Text>
    ) : (
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <EquipmentRow item={item} showChevron onPress={() => onOpen(item)} />
        )}
        contentContainerStyle={s.page}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    )}
  </View>;
}
