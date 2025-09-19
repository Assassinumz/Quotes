import { View, Text, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import GestureRecognizer, { swipeDirections } from 'react-native-swipe-gestures';
import React, { useState, useRef } from 'react'

import { useNavigate, useLocation } from 'react-router-native';

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';


const Saved = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const [showUI, setShowUI] = useState(false)
    const lastTap = useRef(null);


    const config = {
        velocityThreshold: 0.3,
        directionalOffsetThreshold: 80,
    };

    const handleDoubleTap = () => {
        const now = Date.now();
        if (lastTap.current && (now - lastTap.current) < 300) {
            // console.log("Double Tap detected!");
            // do your action here
            setShowUI(!showUI)
        } else {
            lastTap.current = now;
        }
    };

    return (
        <SafeAreaView className='h-full bg-slate-900'>
            <GestureRecognizer
                // onSwipeLeft={state => {
                //     if (count < quotes.length) {
                //         setCount(count + 1);
                //     }
                // }}
                // onSwipeRight={state => {
                //     if (count > 0) {
                //         setCount(count - 1);
                //     }
                // }}
                config={config}
                className="h-full w-screen overflow-hidden">
                <Pressable
                    onPress={handleDoubleTap}
                    style={{ flex: 1 }}>
                    <View className="h-full w-full flex-col bg-slate-900 overflow-hidden">
                        {
                            showUI &&
                            <View
                                className='flex flex-row items-center rounded-full p-5 relative'>
                                <View className='flex flex-row mx-auto'>
                                    <Pressable
                                        onPress={() => navigate('/')}
                                        className={"border border-white py-2 px-5 pl-7 flex flex-row items-center gap-2 rounded-l-full"}
                                    >
                                        <Feather name="home" color="#fff" size={20} />
                                        <Text className={'text-white uppercase font-medium'}>Home</Text>
                                    </Pressable>
                                    <Pressable
                                        onPress={() => navigate('/saved')}
                                        className={"border border-white py-2 px-5 pr-7 flex flex-row items-center gap-2 rounded-r-full"}
                                    >
                                        <Text className='text-white uppercase font-medium'>Saved</Text>
                                        <FontAwesome name="bookmark-o" size={20} color='#fff' />
                                    </Pressable>
                                </View>

                                <Pressable
                                    className={"absolute right-5"}
                                >
                                    <FontAwesome name="bookmark" size={24} color='#08ffc8' />
                                </Pressable>

                            </View>
                        }


                        {/* <View className="flex flex-col p-10 my-auto">
                            <Text className="font-open text-white text-xl">
                                {quotes[count]?.quote}
                            </Text>


                            <View className='flex flex-row items-center w-full justify-between mt-5 '>
                                {
                                    showUI &&
                                    <Text className='text-white font-monoMed'>{count} <Text className='text-[#08ffc8]'>/</Text> {quotes?.length}</Text>
                                }
                                <Text className="ml-auto text-white font-monoMed font-medium text-lg">
                                    <Text className="text-[#08ffc8]">—</Text> {quotes[count]?.author}
                                </Text>
                            </View>
                        </View> */}

                        {
                            showUI &&
                            <View className='flex flex-col p-10'>
                                <Pressable
                                    onPress={() => getRandom()}
                                    className={"border border-[#08ffc8] p-4"}
                                >
                                    <Text className='text-white mx-auto text-lg'>Randomize</Text>
                                </Pressable>
                            </View>
                        }


                    </View>
                </Pressable>

            </GestureRecognizer>
        </SafeAreaView>
    )
}

export default Saved