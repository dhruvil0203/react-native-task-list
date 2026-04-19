export type TaskStatus = "Done" | "In Progress" | "To-do";

export type TaskIcon = {
    name: string;
    backgroundColor: string;
}

export type TASK = {
    id: string;
    Category: string;
    title: string;
    time: string;
    status: TaskStatus;
    icon: TaskIcon,
}
export const TASK: TASK[] = [
    {
        id: "1",
        Category:"Grocery Shopping App Design",
        title: "Market Research",
        time:"10:00 AM",
        status:"Done",
        icon:{
            name:"grid-outline",
            backgroundColor:'#FF6B8A'
        }
    },
    {
        id: "2",
        Category:"Grocery Shopping App Design",
        title: "User Interview",
        time:"11:00 AM",
        status: "In Progress",
        icon:{
            name:"person",
            backgroundColor:'#77f466ff'
        }
    },
    {
        id: "3",
        Category:"Grocery Shopping App Design",
        title: "Wireframing",
        time:"12:00 PM",
        status: "To-do",
        icon:{
            name:"pencil",
            backgroundColor:'#0c4692ff'
        }
    },
]


export const FILTER_OPTIONS = [
    "All",
    "Todo",
    "In Progress",
    "Completed"
] as const;

export type Filter_Options = (typeof FILTER_OPTIONS)[number]