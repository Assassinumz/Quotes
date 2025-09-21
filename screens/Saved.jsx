import { View, Text, Pressable, Animated } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import GestureRecognizer, { swipeDirections } from 'react-native-swipe-gestures';
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-native';

import Navbar from '../components/Navbar';

import AsyncStorage from '@react-native-async-storage/async-storage';


const Saved = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const [count, setCount] = useState(0);
    const [showUI, setShowUI] = useState(false)
    const lastTap = useRef(null);

    const [quotes, setQuotes] = useState([]);


    const fetchSaved = async () => {
        let _saved = await AsyncStorage.getItem('saved')
        if (_saved) {
            setQuotes(JSON.parse(_saved))
        } else {
            setQuotes([])
        }


    }

    useEffect(() => {
        fetchSaved()
    }, [])


    const fadeAnimQuote = useRef(new Animated.Value(1)).current;

    const getRandom = () => {
        let _random = Math.floor(Math.random() * quotes?.length);

        // Fade out
        Animated.timing(fadeAnimQuote, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            // Update count AFTER fade out
            setCount(_random);

            // Fade back in
            Animated.timing(fadeAnimQuote, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }).start();
        });
    };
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


    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideTop = useRef(new Animated.Value(-50)).current;
    const slideBottom = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        if (showUI) {
            Animated.parallel([
                // Common fade
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                // Top slides down
                Animated.spring(slideTop, {
                    toValue: 0,
                    friction: 6,
                    useNativeDriver: true,
                }),
                // Bottom slides up
                Animated.spring(slideBottom, {
                    toValue: 0,
                    friction: 6,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                // Common fade
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                // Top hides up
                Animated.timing(slideTop, {
                    toValue: -50,
                    duration: 200,
                    useNativeDriver: true,
                }),
                // Bottom hides down
                Animated.timing(slideBottom, {
                    toValue: 50,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [showUI]);


    const translateX = useRef(new Animated.Value(0)).current;


    const handleSwipeLeft = () => {
        if (count < quotes.length - 1) {
            Animated.timing(translateX, {
                toValue: -300, // slide left
                duration: 150,
                useNativeDriver: true,
            }).start(() => {
                setCount(prev => prev + 1);
                translateX.setValue(300); // reset from right
                Animated.timing(translateX, {
                    toValue: 0, // slide back to center
                    duration: 150,
                    useNativeDriver: true,
                }).start();
            });
        }
    };

    const handleSwipeRight = () => {
        if (count > 0) {
            Animated.timing(translateX, {
                toValue: 300, // slide right
                duration: 150,
                useNativeDriver: true,
            }).start(() => {
                setCount(prev => prev - 1);
                translateX.setValue(-300); // reset from left
                Animated.timing(translateX, {
                    toValue: 0, // slide back to center
                    duration: 150,
                    useNativeDriver: true,
                }).start();
            });
        }
    };

    return (
        <SafeAreaView className='h-full bg-background pb-5'>
            <GestureRecognizer
                onSwipeLeft={handleSwipeLeft}
                onSwipeRight={handleSwipeRight}
                config={config}
                className="h-full w-screen overflow-hidden">
                <Pressable onPress={handleDoubleTap} style={{ flex: 1 }}>
                    <View className="h-full w-full flex-col bg-background overflow-hidden">

                        <Animated.View
                            style={{
                                opacity: fadeAnim,
                                transform: [{ translateY: slideTop }],
                            }}
                            className="flex flex-row items-center rounded-full p-5 relative"
                        >
                            <Navbar
                                quote={quotes[count]}
                                setQuotes={setQuotes}
                                count={count}
                                setCount={setCount}
                                allSaved={quotes}
                            />
                        </Animated.View>


                        {
                            quotes?.length > 0 ?
                                <Animated.View
                                    style={{
                                        transform: [{ translateX }],
                                        opacity: fadeAnimQuote,
                                    }}
                                    className="flex flex-col p-10 my-auto">
                                    <Text className="font-open text-white text-xl">
                                        {quotes[count]?.quote}
                                    </Text>


                                    <View className='flex flex-row gap-2 items-center w-full justify-between mt-5 '>
                                        <Animated.View
                                            style={{
                                                opacity: fadeAnim,
                                            }}
                                        >
                                            <Text className='text-white font-monoMed'>{count + 1} <Text className='text-[#08ffc8]'>/</Text> {quotes?.length}</Text>
                                        </Animated.View>

                                        <Text className="ml-auto text-white font-monoMed font-medium text-lg">
                                            <Text className="text-[#08ffc8]">—</Text> {quotes[count]?.author}
                                        </Text>
                                    </View>
                                </Animated.View>
                                :
                                <View className="my-auto flex flex-col items-center justify-center">
                                    <Text className="text-white text-3xl">Nothing Saved</Text>
                                </View>
                        }



                        {
                            (quotes?.length > 0 && quotes?.length > 5) &&
                            <Animated.View
                                style={{
                                    opacity: fadeAnim,
                                    transform: [{ translateY: slideBottom }],
                                }}
                                className='flex flex-col px-10'
                            >


                                <Pressable
                                    onPress={() => getRandom()}
                                    className={"border border-[#08ffc8] py-6 rounded-full"}
                                >
                                    <Text className='text-white mx-auto text-lg'>Randomize</Text>
                                </Pressable>
                            </Animated.View>
                        }





                    </View>
                </Pressable>

            </GestureRecognizer>
        </SafeAreaView>
    )
}

export default Saved