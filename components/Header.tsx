import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { MagnifyingGlassIcon, ShoppingCartIcon } from 'phosphor-react-native'
import { router } from 'expo-router'

const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Discover</Text>
        <Pressable style={styles.cart} onPress={() => router.push('/(tabs)/cart')}>
            <ShoppingCartIcon size={22} weight='regular' color='#000'/>
            <View style={styles.cartBadge}>
                <Text style={{color: 'white', fontSize: 12, fontWeight: '500'}}>3</Text>
            </View>
        </Pressable>
      </View>
      <View style={styles.searchBox}>
        <TextInput placeholder='Search...' style={{ flex: 1, height: 36, fontSize: 16 }} placeholderTextColor="#94a3b8" />
        <MagnifyingGlassIcon size={24} />
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    container: {
    },
    header:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems:'center'
    },
    headerText: {
        fontWeight: '500',
        fontSize: 32
    },
    cart: {
        height: 40,
        width: 40,
        backgroundColor: '#F2F3F2',
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
    },
    cartBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#1DC464',
        borderRadius: 50,
        height: 16,
        width: 16,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9
    },
    searchBox: {
        backgroundColor: '#F2F3F2',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'space-between',
        borderRadius: 12,
        marginTop: 16,
        paddingVertical:4,
        paddingHorizontal: 12
    }
})