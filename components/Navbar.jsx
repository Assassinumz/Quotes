import { View, Text, Pressable } from 'react-native'
import React, { useState, useEffect } from 'react'

import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import { useNavigate, useLocation } from 'react-router-native'

import AsyncStorage from '@react-native-async-storage/async-storage';


const Navbar = ({ quote, setQuotes = null, count = null, setCount = null, allSaved = null }) => {
    const navigate = useNavigate()
    const location = useLocation()

    const [savedQuotes, setSavedQuotes] = useState([])
    const [isSaved, setIsSaved] = useState(false)

    useEffect(() => {
        const obj = savedQuotes.find(o => o._id === quote?._id);
        if (obj) {
            setIsSaved(true)
        }
        else {
            setIsSaved(false)
        }
    }, [quote])

    const getQuotes = async () => {
        const _quotes = await AsyncStorage.getItem('saved');
        console.log('saved', _quotes)
        if (_quotes) {
            setSavedQuotes(JSON.parse(_quotes))
        }

    }

    useEffect(() => {
        getQuotes()
    }, [])


    const saveData = async () => {
        try {
            setSavedQuotes((prev) => {
                const updatedQuotes = [...prev, quote]
                AsyncStorage.setItem('saved', JSON.stringify(updatedQuotes))
                return updatedQuotes
            });
            setIsSaved(true)
        } catch (e) {
            console.error("Failed to save data", e);
        }
    };

    const removeQuote = async () => {
        setSavedQuotes((prev) => {
            const updatedQuotes = prev.filter(item => item._id !== quote._id)
            AsyncStorage.setItem('saved', JSON.stringify(updatedQuotes))

            if (location.pathname === '/saved') {
                setQuotes(updatedQuotes)

                if (count > 0) {
                    setCount(count - 1)
                }
            }

            return updatedQuotes

        })
        setIsSaved(false)


    }


    return (
        <>
            <View className='flex flex-row mx-auto'>
                <Pressable
                    onPress={() => navigate('/')}
                    className={`border ${location.pathname === '/' ? 'border-primary' : 'border-white'} py-2 px-5 pl-7 flex flex-row items-center gap-2 rounded-l-full`}
                >
                    <Feather name="home" color={`${location.pathname === '/' ? '#08ffc8' : '#fff'}`} size={20} />
                    <Text className={`${location.pathname === '/' ? 'text-primary' : 'text-white'} uppercase font-medium`}>Home</Text>
                </Pressable>

                <Pressable
                    onPress={() => navigate('/saved')}
                    className={`border ${location.pathname === '/saved' ? 'border-primary' : 'border-white'} py-2 px-5 pr-7 flex flex-row items-center gap-2 rounded-r-full`}
                >
                    <Text className={`${location.pathname === '/saved' ? 'text-primary' : 'text-white'} uppercase font-medium`}>Saved</Text>
                    <FontAwesome name="bookmark-o" size={20} color={`${location.pathname === '/saved' ? '#08ffc8' : '#fff'}`} />
                </Pressable>
            </View>

            {
                location.pathname === '/saved' ?
                    allSaved.length > 0 &&
                    <Pressable
                        onPress={() => isSaved ? removeQuote() : saveData()}
                        className={"absolute right-5"}
                    >
                        <FontAwesome name={`${isSaved ? 'bookmark' : 'bookmark-o'}`} size={24} color='#08ffc8' />
                    </Pressable>
                    :
                    <Pressable
                        onPress={() => isSaved ? removeQuote() : saveData()}
                        className={"absolute right-5"}
                    >
                        <FontAwesome name={`${isSaved ? 'bookmark' : 'bookmark-o'}`} size={24} color='#08ffc8' />
                    </Pressable>
            }


        </>
    )
}

export default Navbar