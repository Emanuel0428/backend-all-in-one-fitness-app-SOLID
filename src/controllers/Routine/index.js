import RoutineQueryController from './RoutineQueryController.js';
import RoutineMutationController from './RoutineMutationController.js';

const routineQueryController = new RoutineQueryController();
const routineMutationController = new RoutineMutationController();

export const getUserRoutines = routineQueryController.getUserRoutines.bind(routineQueryController);
export const getRoutineById = routineQueryController.getRoutineById.bind(routineQueryController);
export const getUserRoutinesByIdOrEmail = routineQueryController.getUserRoutinesByIdOrEmail.bind(routineQueryController);

export const createRoutine = routineMutationController.createRoutine.bind(routineMutationController);
export const updateRoutine = routineMutationController.updateRoutine.bind(routineMutationController);
export const deleteRoutine = routineMutationController.deleteRoutine.bind(routineMutationController);


