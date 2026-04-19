import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Colors from '@/constants/Color'

type DateItem = {
    key: string,
    month: string,
    day: number,
    weekday: string,
    date: Date,
    isSelected: boolean,
}

const generateDates = (): DateItem[] => {
    const base = new Date(2026, 4, 19);
    return Array.from({ length: 5 }, (_, i) => {
        const date = new Date(base);
        date.setDate(base.getDate() + i);
        return {
            key: date.toISOString(),
            month: date.toLocaleDateString("en-US", { month: "short" }),
            day: date.getDate(),
            weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
            date: date,
            isSelected: i === 0,
        };
    });
};

const DATES = generateDates();
const DEFAULT_SELECTED = DATES[2].key;

const DateSelector = () => {
    const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED);
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container} >
            {
                DATES.map((item) => {
                    const isSelected = item.key === selectedDate;
                    return (
                        <TouchableOpacity
                            key={item.key}
                            style={[styles.dateItem, isSelected && styles.dateItemSelected]}
                            onPress={() => setSelectedDate(item.key)}
                        >
                            <Text style={[styles.month, isSelected && styles.selectedText]}>{item.month}</Text>
                            <Text style={[styles.day, isSelected && styles.selectedText]}>{item.day}</Text>
                            <Text style={[styles.weekday, isSelected && styles.selectedText]}>{item.weekday}</Text>
                        </TouchableOpacity>
                    )
                })
            }
        </ScrollView>
    )
}

export default DateSelector

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        gap: 8,
        paddingVertical: 10,
    },
    dateItem: {
        alignItems: "center",
        alignSelf: "flex-start",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 20,
        minWidth: 64,
    },
    dateItemSelected: {
        backgroundColor: Colors.primary,
    },
    month: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 6,
    },
    day: {
        fontSize: 22,
        fontWeight: "700",
        color: Colors.textPrimary,
        marginBottom: 6,
    },
    weekday: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    selectedText: {
        color: "#FFFFFF",
    },
});