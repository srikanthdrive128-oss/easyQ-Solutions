import { List, Typography } from '@mui/material';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDelete, onToggle }) => {
    if (tasks.length === 0) {
        return <Typography align="center">No tasks found</Typography>;
    }

    return (
        <List>
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </List>
    );
};

export default TaskList;
