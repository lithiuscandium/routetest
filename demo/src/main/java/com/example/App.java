package com.example;

/**
 * Hello world!
 *
 */
public class App 
{
    
    static void setAge(int age) {
        if (age < 0) {
            throw new IllegalArgumentException("年龄不能为负数：" + age);
        }
        System.out.println("设置年龄为：" + age);
    }

    public static void main(String[] args) {
        setAge(-5);
    
}

}