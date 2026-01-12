import { globalStyles } from '@/styles/global-styles';
import React from 'react'
import { Text, type TextProps } from 'react-native'

interface Props extends TextProps {
 variant?: 'h1' | 'h2' | 'h3';

}

export const ThemeText = ({ children, variant, ...rest }: Props) => {

 return (

  <Text style={
   [{ color: 'white', fontFamily: 'SpaceMono-Regular', },
   variant === 'h1' && globalStyles.mainResult,
   variant === 'h2' && globalStyles.subResult
   ]
  }
   numberOfLines={1} adjustsFontSizeToFit={true}
   {...rest}
  >{children}</Text >


 )

}
