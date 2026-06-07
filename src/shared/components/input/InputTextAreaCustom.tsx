import React from 'react';
import { Input } from 'antd';

export interface InputTextAreaCustomProps extends Record<string, any> {}

const InputTextAreaCustom: React.FC<InputTextAreaCustomProps> = ({ ...props }) => {
  return <Input.TextArea placeholder=" " className="min-h-10 w-full!" {...props} />;
};

export default InputTextAreaCustom;
