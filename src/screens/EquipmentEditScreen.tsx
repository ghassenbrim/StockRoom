import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, Text, View } from 'react-native';
import { AppForm, AppFormField, ErrorMessage, SubmitButton } from '../components/forms';
import CategoryPicker from '../components/CategoryPicker';
import type { Values } from '../models/equipment';
import { categories } from '../data/categories';
import { s } from '../theme';

export const schema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(80, 'Name must be at most 80 characters'),
  quantity: Yup.string()
    .required('Quantity is required')
    .matches(/^[1-9][0-9]{0,2}$/, 'Quantity must be an integer from 1 to 999')
    .test(
      'ascii-integer',
      'Quantity must be an integer from 1 to 999',
      value => typeof value === 'string'
        && value.length <= 3
        && [...value].every(character => character >= '0' && character <= '9')
        && Number(value) >= 1
        && Number(value) <= 999,
    ),
  categoryId: Yup.string()
    .required('Category is required')
    .oneOf(categories.map(category => category.id), 'Choose a known category'),
  description: Yup.string().max(300, 'Description must be at most 300 characters'),
  available: Yup.boolean().required(),
});

function Fields() {
  const { values, setFieldValue } = useFormikContext<Values>();
  return <>
    <AppFormField name="name" label="Name" />
    <AppFormField name="quantity" label="Quantity" keyboardType="numeric" />
    <AppFormField name="description" label="Description" multiline />
    <CategoryPicker
      value={values.categoryId}
      onChange={id => { void setFieldValue('categoryId', id, true); }}
    />
    <ErrorMessage name="categoryId" />
    <View style={s.line}>
      <Text style={[s.bold, s.fill]}>Available</Text>
      <Switch
        accessibilityLabel="Available"
        value={values.available}
        onValueChange={available => { void setFieldValue('available', available, true); }}
      />
    </View>
    <SubmitButton />
  </>;
}

type Props = { initial: Values; onSave: (values: Values) => void };
export default function EquipmentEditScreen({ initial, onSave }: Props) {
  return <ScrollView keyboardShouldPersistTaps="handled">
    <AppForm initial={initial} schema={schema} onSubmit={onSave}>
      <Fields />
    </AppForm>
  </ScrollView>;
}
