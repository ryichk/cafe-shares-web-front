import type React from 'react';

export interface SelectData {
  name: string;
  code: string;
}

export interface FormItem {
  label: string;
  name: string;
  state: string;
  setState: React.Dispatch<React.SetStateAction<string>>;
}

export interface SelectProps extends FormItem {
  data: Array<SelectData>;
}

export interface InputProps extends FormItem {
  placeholder: string;
}
