import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import Colors from "@/constants/Color";
import { TASK } from "@/constants/Task";
import Header from "@/components/Header";
import DateSelector from "@/components/DateSelector";
import FilterTabs from "@/components/FilterTabs";
import { useState } from "react";
import { Filter_Options } from "@/constants/Task";
import TaskCard from "@/components/TaskCard";

const Index = () => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<Filter_Options>("All");

  const filteredTasks = activeFilter === "All"
    ? TASK
    : TASK.filter((task) => {
      if (activeFilter === "Todo") return task.status === "To-do";
      if (activeFilter === "In Progress") return task.status === "In Progress";
      if (activeFilter === "Completed") return task.status === "Done";
      return true;
    });
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} />}
        ListHeaderComponent={
          <>
            <Header />
            <DateSelector />
            <FilterTabs selected={activeFilter} onSelect={setActiveFilter} />
          </>
        }
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
