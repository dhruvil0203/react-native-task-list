import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { FILTER_OPTIONS, Filter_Options } from '@/constants/Task'
import Colors from '@/constants/Color'

type FILTER_TABS = {
    selected: Filter_Options,
    onSelect: (filter: Filter_Options) => void
}

const FilterTabs = ({ selected, onSelect }: FILTER_TABS) => {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container} contentContainerStyle={styles.contentContainer}>
            {
                FILTER_OPTIONS.map((filter) => {
                    const isSelected = filter === selected;
                    return (
                        <TouchableOpacity
                            key={filter}
                            style={[styles.tab, isSelected && styles.tabSelected]}
                            onPress={() => onSelect(filter)}
                        >
                            <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>{filter}</Text>
                        </TouchableOpacity>
                    )
                })
            }
        </ScrollView>
    )
}

export default FilterTabs

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
    },
    contentContainer: {
        paddingHorizontal: 20,
        gap: 10,
        alignItems: "center",
    },
    tab: {
        alignSelf: "flex-start",
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 22,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    tabSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.textSecondary,
    },
    tabTextSelected: {
        color: "#FFFFFF",
        fontWeight: "600",
    },
});