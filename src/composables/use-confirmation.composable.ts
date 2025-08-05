import { ref } from 'vue';

const visible = ref(false);
const message = ref('');
let resolver: (value: boolean) => void;

export function useConfirmation() {
  const confirm = (msg: string): Promise<boolean> => {
    message.value = msg;
    visible.value = true;

    return new Promise((resolve) => {
      resolver = resolve;
    });
  };

  const onConfirm = () => {
    visible.value = false;
    resolver(true);
  };

  const onCancel = () => {
    visible.value = false;
    resolver(false);
  };

  return {
    visible,
    message,
    confirm,
    onConfirm,
    onCancel,
  };
}
