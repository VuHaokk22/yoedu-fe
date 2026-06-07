import { FormFieldType } from '@/shared/types/form-field-type';
import { rules } from '@/shared/utils/rules';
import { LockOutlined, MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';

export const registerFormFields = [
  {
    name: 'fullName',
    label: 'Họ và tên',
    type: FormFieldType.Input,
    placeholder: 'Họ và tên',
    icon: UserOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng nhập họ và tên',
      },
    ],
  },
  {
    name: 'username',
    label: 'Tên đăng nhập',
    type: FormFieldType.Input,
    placeholder: 'Tên đăng nhập',
    icon: UserOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng nhập tên đăng nhập',
      },
    ],
  },
  {
    name: 'email',
    label: 'Email',
    type: FormFieldType.Input,
    placeholder: 'Email',
    icon: MailOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng nhập email',
      },
      rules.email,
    ],
  },
  {
    name: 'phone',
    label: 'Số điện thoại',
    type: FormFieldType.Input,
    placeholder: 'Số điện thoại',
    icon: PhoneOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng nhập số điện thoại',
      },
      rules.phone,
    ],
  },
  {
    name: 'password',
    label: 'Mật khẩu',
    type: FormFieldType.InputPassword,
    placeholder: 'Mật khẩu',
    icon: LockOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng nhập mật khẩu',
      },
      rules.password,
    ],
  },
  {
    name: 'confirmPassword',
    label: 'Xác nhận mật khẩu',
    type: FormFieldType.InputPassword,
    placeholder: 'Xác nhận mật khẩu',
    icon: LockOutlined,
    rules: [
      {
        required: true,
        message: 'Vui lòng xác nhận mật khẩu',
      },
      rules.password,
      ({ getFieldValue }: any) => ({
        validator(_: any, value: string) {
          if (!value || getFieldValue('password') === value) {
            return Promise.resolve();
          }

          return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
        },
      }),
    ],
  },
];
