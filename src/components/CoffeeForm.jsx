import { coffeeOptions } from '../utils/index.js';
import { useState } from 'react';
import Modal from './Modal.jsx';
import Authentication from './Authentication.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { doc, setDoc } from 'firebase/firestore';
import { database } from '../../firebase.js';

export default function CoffeeForm(props) {
    const { isAuthenticated } = props;
    const [showModal, setShowModal] = useState(false);

    const [selectedCoffee, setSelectedCoffee] = useState(null);
    const [showCoffeeTypes, setShowCoffeeTypes] = useState(false);
    const [coffeeCost, setCoffeeCost] = useState(0);
    const [hour, setHour] = useState(0);
    const [min, setMin] = useState(0);

    const [isSubmitting, setIsSubmitting] = useState(false);

    const { globalData, setGlobalData, globalUser } = useAuth();

    async function handleSubmitForm() {
        if (!isAuthenticated) {
            setShowModal(true);
            return;
        }

        setIsSubmitting(true);

        console.log(selectedCoffee, coffeeCost, hour, min);
        if (!selectedCoffee || !coffeeCost) {
            if (coffeeCost <= 0) {
                console.log('Problem');
                setIsSubmitting(false);
                return;
            }
        }

        try {
            // New global data for manipulation:
            const newGlobalData = {
                ...(globalData || {})
            };

            // UTC time now:
            const nowTime = Date.now();
            // Time given by user:
            const timeToSubtract = (hour * 60 * 60 * 1000) + (min * 60 * 1000);

            // Total time since consumption:
            const timeStamp = nowTime - timeToSubtract;
            const newData = { name: selectedCoffee, cost: coffeeCost };

            // Updation in newGlobalData:
            newGlobalData[timeStamp] = newData;

            // Finally update globalData:
            setGlobalData(newGlobalData);

            // Persistance with firestore:
            const userRef = doc(database, 'users', globalUser.uid);

            const response = await setDoc(userRef, {
                [timeStamp]: newData,
            }, { merge: true });
        } catch (error) {
            console.log(error.message);
        }
        finally {
            setCoffeeCost(0);
            setHour(0);
            setMin(0);
            setSelectedCoffee(null);
            setIsSubmitting(false);
        }

    };

    function handleCloseModal() {
        setShowModal(false);
    }

    return (
        <>
            {showModal && <Modal handleCloseModal={handleCloseModal} >
                <Authentication handleCloseModal={handleCloseModal} />
            </Modal>}
            <div className="section-header">
                <i className="fa-solid fa-pencil"></i>
                <h2>Start Tracking Today</h2>
            </div>
            <h4>Select coffee type</h4>
            <div className="coffee-grid">
                {coffeeOptions.slice(0, 5).map((option, optionIndex) => {
                    return <button onClick={
                        () => {
                            setSelectedCoffee(option.name);
                            setShowCoffeeTypes(false);
                        }
                    } className={'button-card' + (option.name === selectedCoffee ? ' coffee-button-selected' : ' ')} key={optionIndex}>
                        <h4>{option.name}</h4>
                        <p>{option.caffeine}mg</p>
                    </button>
                })
                }

                <button onClick={
                    () => {
                        setSelectedCoffee(null);
                        setShowCoffeeTypes(true);
                    }
                } className={'button-card' + (setShowCoffeeTypes === true ? ' coffee-button-selected' : ' ')}>
                    <h4>Other</h4>
                    <p>n/a</p>
                </button>
            </div>

            {showCoffeeTypes &&
                (<select onChange={
                    (event) => {
                        setSelectedCoffee(event.target.value);
                    }
                } name="coffee-list" id="coffee-list">
                    <option value={null}>Select Coffee</option>
                    {coffeeOptions.map((option, optionIndex) => {
                        return <option value={option.name} key={optionIndex}>
                            {option.name} ({option.caffeine}mg)
                        </option>
                    })}
                </select>)
            }

            <h4>Add the cost ($)</h4>
            <input type="number" value={coffeeCost} onChange={
                (event) => {
                    setCoffeeCost(event.target.value);
                }
            } placeholder='Coffee Cost' className='w-full' />

            <h4>Time since consumption</h4>
            <div className="time-entry">
                <div>
                    <h6>Hours</h6>
                    <select onChange={(e) => {
                        setHour(e.target.value)
                    }} id="hours-select">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map((hour, hourIndex) => {
                            return (
                                <option key={hourIndex} value={hour}>{hour}</option>
                            )
                        })}
                    </select>
                </div>
                <div>
                    <h6>Mins</h6>
                    <select onChange={(e) => {
                        setMin(e.target.value)
                    }} id="mins-select">
                        {[0, 5, 10, 15, 30, 45].map((min, minIndex) => {
                            return (
                                <option key={minIndex} value={min}>{min}</option>
                            )
                        })}
                    </select>
                </div>
            </div>

            <button onClick={handleSubmitForm} className='button-center' >{isSubmitting ? "Submitting..." : 'Add Entry'}</button>
        </>
    );
};